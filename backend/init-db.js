const { sequelize } = require('./config/database');
const Tenant = require('./models/tenant');
const Category = require('./models/category');
const Section = require('./models/section');
const MenuItem = require('./models/menu_item');
const User = require('./models/user');
const Supplier = require('./models/supplier');
const InventoryItem = require('./models/inventoryItem');
const StockAdjustment = require('./models/stockAdjustment');
const Order = require('./models/order');
const OrderItem = require('./models/order_item');
const Tag = require('./models/tag');
const MenuItemTag = require('./models/menuItemTag');
const bcrypt = require('bcryptjs');

const initDB = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced successfully');
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password', salt);

    // ─── Tenant 1: South Kitchen ───────────────────────────────
    const southKitchen = await Tenant.create({ name: 'South Kitchen', slug: 'south-kitchen' });

    await User.create({ tenant_id: southKitchen.id, name: 'Sanjay Prabhakar', email: 'owner@southkitchen.com', password_hash: hashedPassword, role: 'OWNER' });
    await User.create({ tenant_id: southKitchen.id, name: 'Kiran Kumar', email: 'admin@southkitchen.com', password_hash: hashedPassword, role: 'ADMIN' });
    await User.create({ tenant_id: southKitchen.id, name: 'Ramesh Ravi', email: 'staff@southkitchen.com', password_hash: hashedPassword, role: 'STAFF' });
    console.log('South Kitchen users created (Owner: Sanjay Prabhakar)');

    // Categories
    const breakfast = await Category.create({ tenant_id: southKitchen.id, name: 'Breakfast', display_order: 1 });
    const traditionalDosas = await Category.create({ tenant_id: southKitchen.id, name: 'Traditional Dosas', display_order: 2 });
    const meals = await Category.create({ tenant_id: southKitchen.id, name: 'South Indian Meals', display_order: 3 });
    const beverages = await Category.create({ tenant_id: southKitchen.id, name: 'Beverages', display_order: 4 });

    // Sections
    const idliVada = await Section.create({ tenant_id: southKitchen.id, category_id: breakfast.id, name: 'Idli & Vada', display_order: 1 });
    const bathItems = await Section.create({ tenant_id: southKitchen.id, category_id: breakfast.id, name: 'Baths & Rice Items', display_order: 2 });
    
    // Breakfast - Idli & Vada
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: breakfast.id, section_id: idliVada.id, name: 'Thatte Idli', description: 'Soft plate-sized idli served with coconut chutney and sambar', price: 40.00, display_order: 1 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: breakfast.id, section_id: idliVada.id, name: 'Maddur Vada', description: 'Crispy fried snack with onion and semolina', price: 30.00, display_order: 2 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: breakfast.id, section_id: idliVada.id, name: 'Uddina Vada', description: 'Crispy medu vada with sambar dip', price: 35.00, display_order: 3 });

    // Breakfast - Baths
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: breakfast.id, section_id: bathItems.id, name: 'Chow Chow Bath', description: 'Combination of spicy Khara Bath and sweet Kesari Bath', price: 65.00, display_order: 1 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: breakfast.id, section_id: bathItems.id, name: 'Bisibele Bath', description: 'Hot lentil rice dish with pure ghee and boondi topping', price: 70.00, display_order: 2 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: breakfast.id, section_id: bathItems.id, name: 'Shavige Bath', description: 'Vermicelli upma with lemon and peanuts', price: 50.00, display_order: 3 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: breakfast.id, section_id: bathItems.id, name: 'Puliyogare', description: 'Traditional tamarind rice', price: 60.00, display_order: 4 });

    // Dosas (No sections, flat category)
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: traditionalDosas.id, section_id: null, name: 'Plain Dosa', description: 'Classic crispy rice crepe roasted with ghee', price: 60.00, display_order: 1 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: traditionalDosas.id, section_id: null, name: 'Butter Masala Dosa', description: 'Crispy dosa layered with red chutney, potato palya, and generous butter', price: 90.00, display_order: 2 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: traditionalDosas.id, section_id: null, name: 'Set Dosa', description: 'Set of 3 soft, spongy dosas served with saagu', price: 75.00, display_order: 3 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: traditionalDosas.id, section_id: null, name: 'Rava Dosa', description: 'Crispy semolina dosa with onions, cumin, and green chillies', price: 85.00, display_order: 4 });

    // Meals
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: meals.id, section_id: null, name: 'South Indian Mini Meal', description: 'Rice, Sambar, Rasam, Palya, Papad, and Curd', price: 120.00, display_order: 1 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: meals.id, section_id: null, name: 'South Indian Full Meal', description: 'Poori, Sweet, Rice, Sambar, Rasam, 2 Palyas, Majjige, and Beeda', price: 180.00, display_order: 2 });

    // Beverages
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: beverages.id, section_id: null, name: 'Filter Coffee', description: 'Strong, frothy traditional South Indian drip coffee', price: 25.00, display_order: 1 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: beverages.id, section_id: null, name: 'Tea', description: 'Cardamom and ginger infused hot tea', price: 20.00, display_order: 2 });
    await MenuItem.create({ tenant_id: southKitchen.id, category_id: beverages.id, section_id: null, name: 'Badam Milk', description: 'Warm milk enriched with crushed almonds and saffron', price: 40.00, display_order: 3 });

    console.log('South Kitchen menu seeded (4 categories, 2 sections, 16 items)');

    // Tags for South Kitchen
    const tagVegan = await Tag.create({ tenant_id: southKitchen.id, name: 'Vegan', color: '#22c55e' });
    const tagSpicy = await Tag.create({ tenant_id: southKitchen.id, name: 'Spicy', color: '#ef4444' });
    const tagChefPick = await Tag.create({ tenant_id: southKitchen.id, name: "Chef's Pick", color: '#f59e0b' });
    const tagGlutenFree = await Tag.create({ tenant_id: southKitchen.id, name: 'Gluten-Free', color: '#8b5cf6' });
    const tagMustTry = await Tag.create({ tenant_id: southKitchen.id, name: 'Must Try', color: '#ec4899' });

    // Attach tags to South Kitchen items
    const thatte = await MenuItem.findOne({ where: { name: 'Thatte Idli', tenant_id: southKitchen.id } });
    const chowchow = await MenuItem.findOne({ where: { name: 'Chow Chow Bath', tenant_id: southKitchen.id } });
    const butterDosa = await MenuItem.findOne({ where: { name: 'Butter Masala Dosa', tenant_id: southKitchen.id } });
    const puliyogare = await MenuItem.findOne({ where: { name: 'Puliyogare', tenant_id: southKitchen.id } });
    const fullMeal = await MenuItem.findOne({ where: { name: 'South Indian Full Meal', tenant_id: southKitchen.id } });
    const coffee = await MenuItem.findOne({ where: { name: 'Filter Coffee', tenant_id: southKitchen.id } });

    await thatte.setTags([tagChefPick, tagMustTry]);
    await chowchow.setTags([tagChefPick]);
    await butterDosa.setTags([tagMustTry, tagSpicy]);
    await puliyogare.setTags([tagVegan, tagGlutenFree]);
    await fullMeal.setTags([tagMustTry]);
    await coffee.setTags([tagMustTry]);

    console.log('South Kitchen tags seeded');

    // Inventory Data Seeding
    const kkrRice = await Supplier.create({ tenant_id: southKitchen.id, name: 'KKR Rice Traders', contact_name: 'Kumar', email: 'orders@kkrrice.com', phone: '9876543210' });
    const nandini = await Supplier.create({ tenant_id: southKitchen.id, name: 'Nandini Dairy', contact_name: 'Srinivas', email: 'supply@nandini.com', phone: '9012345678' });
    const cothas = await Supplier.create({ tenant_id: southKitchen.id, name: 'Cothas Coffee', contact_name: 'Raghu', email: 'sales@cothas.com', phone: '9988776655' });

    await InventoryItem.create({ tenant_id: southKitchen.id, supplier_id: kkrRice.id, name: 'Sona Masuri Rice', sku: 'RICE-SM-25', unit: 'kg', current_stock: 150.0, low_stock_threshold: 30, cost_per_unit: 55.00 });
    await InventoryItem.create({ tenant_id: southKitchen.id, supplier_id: kkrRice.id, name: 'Urad Dal', sku: 'DAL-UD-10', unit: 'kg', current_stock: 45.0, low_stock_threshold: 15, cost_per_unit: 130.00 });
    const ghee = await InventoryItem.create({ tenant_id: southKitchen.id, supplier_id: nandini.id, name: 'Pure Cow Ghee', sku: 'GHEE-1L', unit: 'L', current_stock: 8.5, low_stock_threshold: 3, cost_per_unit: 650.00 });
    const coffeePowder = await InventoryItem.create({ tenant_id: southKitchen.id, supplier_id: cothas.id, name: 'Filter Coffee Powder (80:20)', sku: 'COFFEE-8020', unit: 'kg', current_stock: 4.0, low_stock_threshold: 2, cost_per_unit: 450.00 });

    await StockAdjustment.create({ tenant_id: southKitchen.id, inventory_item_id: ghee.id, change_amount: 8.5, reason: 'delivery', notes: 'Initial stock setup' });
    await StockAdjustment.create({ tenant_id: southKitchen.id, inventory_item_id: coffeePowder.id, change_amount: 4.0, reason: 'delivery', notes: 'Initial stock setup' });

    console.log('South Kitchen inventory seeded');

    // ─── Orders Seed Data for South Kitchen ─────────────────────────
    const thatteIdli = await MenuItem.findOne({ where: { name: 'Thatte Idli' } });
    const setDosa = await MenuItem.findOne({ where: { name: 'Set Dosa' } });
    const filterCoffee = await MenuItem.findOne({ where: { name: 'Filter Coffee' } });
    const ravaDosa = await MenuItem.findOne({ where: { name: 'Rava Dosa' } });

    const order1 = await Order.create({
      tenant_id: southKitchen.id,
      customer_name: 'Rahul K.',
      table_number: '3',
      status: 'PENDING',
      payment_status: 'UNPAID',
      total_amount: 155.00
    });
    await OrderItem.create({ order_id: order1.id, menu_item_id: thatteIdli.id, quantity: 2, unit_price: 40.0, subtotal: 80.0, notes: 'Extra chutney' });
    await OrderItem.create({ order_id: order1.id, menu_item_id: setDosa.id, quantity: 1, unit_price: 75.0, subtotal: 75.0 });

    const order2 = await Order.create({
      tenant_id: southKitchen.id,
      customer_name: 'Neha S.',
      table_number: '12',
      status: 'PREPARING',
      payment_status: 'PAID',
      total_amount: 110.00
    });
    await OrderItem.create({ order_id: order2.id, menu_item_id: ravaDosa.id, quantity: 1, unit_price: 85.0, subtotal: 85.0 });
    await OrderItem.create({ order_id: order2.id, menu_item_id: filterCoffee.id, quantity: 1, unit_price: 25.0, subtotal: 25.0 });
    
    const order3 = await Order.create({
      tenant_id: southKitchen.id,
      customer_name: 'Vikram',
      table_number: 'Takeaway',
      status: 'READY',
      payment_status: 'PAID',
      total_amount: 50.00
    });
    await OrderItem.create({ order_id: order3.id, menu_item_id: filterCoffee.id, quantity: 2, unit_price: 25.0, subtotal: 50.0 });
    
    console.log('South Kitchen mock orders seeded');

    // ─── Tenant 2: The Brew Barn (unchanged) ──────────────────────────────
    const brewBarn = await Tenant.create({ name: 'The Brew Barn', slug: 'brew-barn' });

    await User.create({ tenant_id: brewBarn.id, name: 'Sarah Mitchell', email: 'owner@brewbarn.com', password_hash: hashedPassword, role: 'OWNER' });
    console.log('The Brew Barn tenant + owner created');

    const coffees = await Category.create({ tenant_id: brewBarn.id, name: 'Coffees', display_order: 1 });
    const pastries = await Category.create({ tenant_id: brewBarn.id, name: 'Pastries & Bakes', display_order: 2 });

    const hotCoffee = await Section.create({ tenant_id: brewBarn.id, category_id: coffees.id, name: 'Hot', display_order: 1 });
    const icedCoffee = await Section.create({ tenant_id: brewBarn.id, category_id: coffees.id, name: 'Iced', display_order: 2 });

    await MenuItem.create({ tenant_id: brewBarn.id, category_id: coffees.id, section_id: hotCoffee.id, name: 'Espresso', description: 'Rich single shot', price: 3.00, display_order: 1 });
    await MenuItem.create({ tenant_id: brewBarn.id, category_id: coffees.id, section_id: hotCoffee.id, name: 'Cappuccino', description: 'Espresso with steamed milk foam', price: 4.50, display_order: 2 });
    await MenuItem.create({ tenant_id: brewBarn.id, category_id: coffees.id, section_id: hotCoffee.id, name: 'Flat White', description: 'Double espresso with velvety microfoam', price: 4.50, display_order: 3 });
    await MenuItem.create({ tenant_id: brewBarn.id, category_id: coffees.id, section_id: icedCoffee.id, name: 'Iced Latte', description: 'Chilled espresso with cold milk', price: 5.00, display_order: 1 });
    await MenuItem.create({ tenant_id: brewBarn.id, category_id: coffees.id, section_id: icedCoffee.id, name: 'Cold Brew', description: '16-hour slow-steeped cold brew', price: 4.50, display_order: 2 });

    await MenuItem.create({ tenant_id: brewBarn.id, category_id: pastries.id, section_id: null, name: 'Croissant', description: 'Flaky French butter croissant', price: 3.50, display_order: 1 });
    await MenuItem.create({ tenant_id: brewBarn.id, category_id: pastries.id, section_id: null, name: 'Blueberry Muffin', description: 'Freshly baked with real blueberries', price: 3.99, display_order: 2 });
    await MenuItem.create({ tenant_id: brewBarn.id, category_id: pastries.id, section_id: null, name: 'Chocolate Brownie', description: 'Rich fudgy brownie with walnuts', price: 4.50, display_order: 3 });

    console.log('Brew Barn menu seeded (2 categories, 2 sections, 8 items)');

    // Tags for Brew Barn
    const tagOrganic = await Tag.create({ tenant_id: brewBarn.id, name: 'Organic', color: '#22c55e' });
    const tagPopular = await Tag.create({ tenant_id: brewBarn.id, name: 'Popular', color: '#f59e0b' });
    const tagDairyFree = await Tag.create({ tenant_id: brewBarn.id, name: 'Dairy-Free', color: '#8b5cf6' });

    const espresso = await MenuItem.findOne({ where: { name: 'Espresso', tenant_id: brewBarn.id } });
    const coldBrew = await MenuItem.findOne({ where: { name: 'Cold Brew', tenant_id: brewBarn.id } });
    const croissant = await MenuItem.findOne({ where: { name: 'Croissant', tenant_id: brewBarn.id } });

    await espresso.setTags([tagOrganic, tagPopular]);
    await coldBrew.setTags([tagDairyFree, tagPopular]);
    await croissant.setTags([tagPopular]);

    console.log('Brew Barn tags seeded');

    console.log('\n━━━ Database initialization complete! ━━━');
    console.log('\nSample login credentials (password for all: "password"):');
    console.log('  Owner:  owner@southkitchen.com (Sanjay Prabhakar)');
    console.log('  Admin:  admin@southkitchen.com');
    console.log('  Staff:  staff@southkitchen.com');
    console.log('  Owner:  owner@brewbarn.com');
  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    process.exit();
  }
};

initDB();