
const sequelize = require('./config/database');

const {
    Customer,
    Book,
    Order,
    OrderItem
} = require('./models');

async function createTables() {
    try {
        await sequelize.authenticate();

        console.log('Database connected successfully!');

        await sequelize.sync({ alter: true });

        console.log('All tables created successfully!');
    } catch (error) {
        console.error('Error creating tables:', error);
    } finally {
        await sequelize.close();
    }
}

createTables();
