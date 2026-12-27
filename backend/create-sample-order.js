
const sequelize = require('./config/database');

const {
    Customer,
    Book,
    Order,
    OrderItem
} = require('./models');

async function createSampleOrder() {
    const transaction = await sequelize.transaction();

    try {
        // Find first customer
        const customer = await Customer.findOne({
            order: [['id', 'ASC']]
        });

        // Find first book
        const book = await Book.findOne({
            order: [['id', 'ASC']]
        });

        if (!customer || !book) {
            throw new Error('Customer or Book not found!');
        }

        const quantity = 2;
        const price = Number(book.price);
        const totalAmount = price * quantity;

        // Create order
        const order = await Order.create({
            customerId: customer.id,
            orderDate: new Date(),
            totalAmount: totalAmount,
            status: 'Pending'
        }, { transaction });

        // Create order item
        await OrderItem.create({
            orderId: order.id,
            bookId: book.id,
            quantity: quantity,
            price: price
        }, { transaction });

        await transaction.commit();

        console.log('Sample order created successfully!');
        console.log('Customer ID:', customer.id);
        console.log('Customer Name:', customer.name);
        console.log('Order ID:', order.id);
        console.log('Book:', book.title);
        console.log('Quantity:', quantity);
        console.log('Total Amount:', totalAmount);

    } catch (error) {
        await transaction.rollback();
        console.error('Error:', error.message);
    } finally {
        await sequelize.close();
    }
}

createSampleOrder();
