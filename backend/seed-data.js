
const sequelize = require('./config/database');
const { Customer, Book } = require('./models');
const bcrypt = require('bcryptjs');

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

        // Insert 5 books without duplicating them
        const books = [
            {
                title: 'Python Programming',
                author: 'John Smith',
                category: 'Programming',
                price: 1200,
                stock: 10
            },
            {
                title: 'Java Fundamentals',
                author: 'James Gosling',
                category: 'Programming',
                price: 1500,
                stock: 8
            },
            {
                title: 'Database Systems',
                author: 'Thomas Connolly',
                category: 'Database',
                price: 1800,
                stock: 12
            },
            {
                title: 'Artificial Intelligence',
                author: 'Stuart Russell',
                category: 'AI',
                price: 2500,
                stock: 6
            },
            {
                title: 'Web Development',
                author: 'Jon Duckett',
                category: 'Web',
                price: 2000,
                stock: 9
            }
        ];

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
