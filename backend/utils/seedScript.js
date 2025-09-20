import { faker } from '@faker-js/faker';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import Customer from '../models/Customer.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

dotenv.config();

const regions = ['North', 'South', 'East', 'West', 'Central'];
const categories = ['Electronics', 'Books', 'Clothing', 'Home Goods', 'Sports'];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const seedData = async () => {
  await connectDB();
  try {
    console.log('Clearing old data...');
    await Product.deleteMany({});
    await Customer.deleteMany({});
    await Order.deleteMany({});

    console.log('Seeding new data...');

    // Seed Products
    const products = [];
    for (let i = 0; i < 50; i++) {
      const product = new Product({
        name: faker.commerce.productName(),
        category: faker.helpers.arrayElement(categories),
        price: parseFloat(faker.commerce.price({ min: 10, max: 1000 })),
      });
      products.push(await product.save());
    }
    console.log(`${products.length} products seeded.`);

    // Seed Customers
    const customers = [];
    for (let i = 0; i < 100; i++) {
      const customer = new Customer({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        region: faker.helpers.arrayElement(regions),
      });
      customers.push(await customer.save());
    }
    console.log(`${customers.length} customers seeded.`);

    // Seed Orders
    const orders = [];
    for (let i = 0; i < 500; i++) {
      const randomCustomer = faker.helpers.arrayElement(customers);
      const randomProduct = faker.helpers.arrayElement(products);
      const quantity = faker.number.int({ min: 1, max: 5 });
      const order = new Order({
        customerId: randomCustomer._id,
        productId: randomProduct._id,
        quantity: quantity,
        orderDate: faker.date.between({ from: new Date(new Date().setFullYear(new Date().getFullYear() - 2)), to: new Date() }),
        totalPrice: quantity * randomProduct.price,
      });
      orders.push(await order.save());
    }
    console.log(`${orders.length} orders seeded.`);

    console.log('Data seeding complete!');
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedData();
