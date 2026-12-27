
const bcrypt = require('bcryptjs');
const sequelize = require('./config/database');
const Customer = require('./models/Customer');

async function createUsers() {
    try {
        await sequelize.authenticate();

        // Hash passwords
        const customerPassword = await bcrypt.hash('Customer@123', 10);
        const adminPassword = await bcrypt.hash('Admin@123', 10);

        // Create Customer account if it does not exist
        await Customer.findOrCreate({
            where: { email: 'customer@gmail.com' },
            defaults: {
                name: 'Test Customer',
                email: 'customer@gmail.com',
                password: customerPassword,
                role: 'customer'
            }
        });

        // Create Admin account if it does not exist
        await Customer.findOrCreate({
            where: { email: 'admin@gmail.com' },
            defaults: {
                name: 'Bookstore Admin',
                email: 'admin@gmail.com',
                password: adminPassword,
                role: 'admin'
            }
        });

        console.log('Customer and Admin accounts created successfully!');

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await sequelize.close();
    }
}

createUsers();
