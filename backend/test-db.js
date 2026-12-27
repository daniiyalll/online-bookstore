
const sequelize = require('./config/database');

async function testConnection() {
    try {
        await sequelize.authenticate();

        console.log('PostgreSQL connected successfully!');
        console.log('Database: online_bookstore');

    } catch (error) {
        console.error('Database connection failed:', error.message);
    } finally {
        await sequelize.close();
    }
}

testConnection();
