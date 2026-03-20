const Order = require('../models/order');
const OrderItem = require('../models/order_item');
const MenuItem = require('../models/menu_item');
const Category = require('../models/category');
const Tenant = require('../models/tenant');
const { sequelize } = require('../config/database');
const { Op, fn, col, literal } = require('sequelize');

exports.getAnalytics = async (req, res) => {
  try {
    const tenant_id = req.user.tenant_id;

    // 1. Overview stats
    const totalOrders = await Order.count({ where: { tenant_id } });
    const revenueResult = await Order.findOne({
      where: { tenant_id },
      attributes: [[fn('SUM', col('total_amount')), 'total_revenue']],
      raw: true,
    });
    const totalRevenue = parseFloat(revenueResult?.total_revenue || 0);
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Orders by status
    const ordersByStatus = await Order.findAll({
      where: { tenant_id },
      attributes: ['status', [fn('COUNT', col('id')), 'count']],
      group: ['status'],
      raw: true,
    });

    // Payment status breakdown
    const paidOrders = await Order.count({ where: { tenant_id, payment_status: 'PAID' } });
    const unpaidOrders = await Order.count({ where: { tenant_id, payment_status: 'UNPAID' } });

    // 2. Daily trend (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const dailyTrend = await Order.findAll({
      where: {
        tenant_id,
        createdAt: { [Op.gte]: thirtyDaysAgo },
      },
      attributes: [
        [fn('DATE', col('createdAt')), 'date'],
        [fn('COUNT', col('id')), 'orders'],
        [fn('SUM', col('total_amount')), 'revenue'],
      ],
      group: [fn('DATE', col('createdAt'))],
      order: [[fn('DATE', col('createdAt')), 'ASC']],
      raw: true,
    });

    // 3. Top selling items (by quantity)
    const topItems = await OrderItem.findAll({
      attributes: [
        'menu_item_id',
        [fn('SUM', col('OrderItem.quantity')), 'total_quantity'],
        [fn('SUM', col('OrderItem.subtotal')), 'total_revenue'],
      ],
      include: [
        {
          model: Order,
          attributes: [],
          where: { tenant_id },
          required: true,
        },
        {
          model: MenuItem,
          attributes: ['name'],
          required: true,
        },
      ],
      group: ['OrderItem.menu_item_id', 'MenuItem.id'],
      order: [[fn('SUM', col('OrderItem.quantity')), 'DESC']],
      limit: 10,
      raw: true,
      nest: true,
    });

    // 4. Menu stats
    const totalCategories = await Category.count({ where: { tenant_id, is_active: true } });
    const totalItems = await MenuItem.count({ where: { tenant_id, is_available: true } });

    // 5. Tenant views
    const tenant = await Tenant.findByPk(tenant_id, { attributes: ['views'] });

    res.json({
      overview: {
        totalOrders,
        totalRevenue: Math.round(totalRevenue * 100) / 100,
        avgOrderValue: Math.round(avgOrderValue * 100) / 100,
        totalCategories,
        totalItems,
        menuViews: tenant?.views || 0,
        paidOrders,
        unpaidOrders,
      },
      ordersByStatus: ordersByStatus.map(s => ({
        status: s.status,
        count: parseInt(s.count),
      })),
      dailyTrend: dailyTrend.map(d => ({
        date: d.date,
        orders: parseInt(d.orders),
        revenue: parseFloat(d.revenue || 0),
      })),
      topItems: topItems.map(item => ({
        name: item.MenuItem?.name || 'Unknown',
        quantity: parseInt(item.total_quantity),
        revenue: parseFloat(item.total_revenue || 0),
      })),
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
