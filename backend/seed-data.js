
const sequelize = require('./config/database');
const { Customer, Book } = require('./models');
const bcrypt = require('bcryptjs');
const novels = require('./novels');

async function seedData() {
    try {
        await sequelize.authenticate();

        // Create third customer if it does not exist
        const hashedPassword = await bcrypt.hash('Third@123', 10);

        await Customer.findOrCreate({
            where: { email: 'thirdcustomer@gmail.com' },
            defaults: {
                name: 'Third Customer',
                email: 'thirdcustomer@gmail.com',
                password: hashedPassword,
                role: 'customer'
            }
        });

        // Insert the novel catalogue without duplicating titles
        const books = novels;

        for (const book of books) {
            await Book.findOrCreate({
                where: { title: book.title },
                defaults: book
            });
        }

        console.log('Customers and books inserted successfully!');
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await sequelize.close();
    }
}

seedData();
