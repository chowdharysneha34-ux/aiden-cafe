const Order = require('../models/order');
const OrderItem = require('../models/order_item');
const MenuItem = require('../models/menu_item');
const Tenant = require('../models/tenant');
const { sequelize } = require('../config/database');

exports.createPublicOrder = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { slug } = req.params;
    const { customer_name, table_number, items, notes } = req.body;

    if (!customer_name || !items || !items.length) {
      return res.status(400).json({ message: 'Customer name and at least one item are required' });
    }

    const tenant = await Tenant.findOne({ where: { slug, is_active: true } });
    if (!tenant) return res.status(404).json({ message: 'Restaurant not found' });

    let totalAmount = 0;
    const orderItemsData = [];

    // Verify all items and calculate total securely on backend
    for (const item of items) {
      const menuItem = await MenuItem.findOne({ 
        where: { id: item.menu_item_id, tenant_id: tenant.id, is_available: true } 
      });

      if (!menuItem) {
        await transaction.rollback();
        return res.status(400).json({ message: `Item ${item.menu_item_id} is unavailable or invalid` });
      }

      const quantity = parseInt(item.quantity, 10) || 1;
      const unitPrice = parseFloat(menuItem.price);
      const subtotal = unitPrice * quantity;
      
      totalAmount += subtotal;

      orderItemsData.push({
        menu_item_id: menuItem.id,
        quantity,
        unit_price: unitPrice,
        subtotal,
        notes: item.notes || null
      });
    }

    // Create Order
    const order = await Order.create({
      tenant_id: tenant.id,
      customer_name,
      table_number: table_number || null,
      total_amount: totalAmount,
      notes: notes || null,
      status: 'PENDING',
      payment_status: 'UNPAID'
    }, { transaction });

    // Attach order_id and create OrderItems
    const orderItemsWithIds = orderItemsData.map(oi => ({ ...oi, order_id: order.id }));
    await OrderItem.bulkCreate(orderItemsWithIds, { transaction });

    await transaction.commit();
    res.status(201).json({ message: 'Order placed successfully', order_id: order.id, total_amount: totalAmount });
  } catch (error) {
    await transaction.rollback();
    console.error('Error creating public order:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getTenantOrders = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    // Auto-clean: in a real app we'd paginate or filter by date. Here we just fetch active ones.
    const orders = await Order.findAll({
      where: { tenant_id },
      order: [['createdAt', 'DESC']],
      include: [{
        model: OrderItem,
        include: [{ 
          model: MenuItem, 
          attributes: ['id', 'name', 'category_id']
        }]
      }]
    });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findOne({ where: { id, tenant_id } });
    if (!order) return res.status(404).json({ message: 'Order not found' });

    await order.update({ status });
    res.json(order);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateOrderPayment = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;
    const { id } = req.params;
    const { payment_status } = req.body;

    if (!['UNPAID', 'PAID'].includes(payment_status)) {
      return res.status(400).json({ message: 'Invalid payment status' });
    }

    const order = await Order.findOne({ where: { id, tenant_id } });
    if (!order) return res.status(404).json({ message: 'Order not found' });

    await order.update({ payment_status });
    res.json(order);
  } catch (error) {
    console.error('Error updating payment status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
