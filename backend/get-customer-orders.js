
const sequelize = require('./config/database');

const {
    Customer,
    Order,
    OrderItem,
    Book
} = require('./models');

async function getCustomerOrders() {
    try {
        await sequelize.authenticate();

        // Customer ID
        const customerId = 1;

        const customer = await Customer.findByPk(customerId, {
            attributes: ['id', 'name', 'email'],
            include: [
                {
                    model: Order,
                    as: 'orders',
                    include: [
                        {
                            model: OrderItem,
                            as: 'items',
                            include: [
                                {
                                    model: Book,
                                    as: 'book'
                                }
                            ]
                        }
                    ]
                }
            ]
        });

        if (!customer) {
            console.log('Customer not found!');
            return;
        }

        console.log(
            JSON.stringify(customer, null, 2)
        );

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await sequelize.close();
    }
}

getCustomerOrders();
