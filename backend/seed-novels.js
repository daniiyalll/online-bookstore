// Run once after pulling:  node seed-novels.js
// Idempotent: adds/updates the novel catalogue and removes the old
// textbook titles (with any order items that referenced them).
const sequelize = require('./config/database');
const { Book, Order, OrderItem } = require('./models');
const novels = require('./novels');

const OLD_TEXTBOOKS = [
    'Python Programming',
    'Java Fundamentals',
    'Database Systems',
    'Artificial Intelligence',
    'Web Development'
];

async function seedNovels() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // Remove old textbook titles, clearing order items first (FK safety).
        const oldBooks = await Book.findAll({ where: { title: OLD_TEXTBOOKS } });
        for (const book of oldBooks) {
            const items = await OrderItem.findAll({ where: { bookId: book.id } });
            const orderIds = [...new Set(items.map((item) => item.orderId))];
            await OrderItem.destroy({ where: { bookId: book.id } });
            // Delete orders left with no items at all.
            for (const orderId of orderIds) {
                const remaining = await OrderItem.count({ where: { orderId } });
                if (remaining === 0) {
                    await Order.destroy({ where: { id: orderId } });
                }
            }
            await book.destroy();
            console.log(`Removed old textbook: ${book.title}`);
        }

        // Insert or update every novel.
        for (const novel of novels) {
            const [book, created] = await Book.findOrCreate({
                where: { title: novel.title },
                defaults: novel
            });
            if (!created) {
                await book.update(novel);
            }
            console.log(`${created ? 'Added' : 'Updated'}: ${novel.title}`);
        }

        const total = await Book.count();
        console.log(`Done. ${novels.length} novels seeded, ${total} books in catalogue.`);
    } catch (error) {
        console.error('Error:', error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

seedNovels();
