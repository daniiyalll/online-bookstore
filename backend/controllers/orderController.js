
const { Order, OrderItem, Book } = require('../models');
const sequelize = require('../config/database');

// PLACE NEW ORDER
const placeOrder = async (req, res) => {
    const transaction = await sequelize.transaction();

    try {
        const customerId = req.session.user.id;
        const { customerId: bodyCustomerId, bookId, quantity } = req.body;

        if (
            bodyCustomerId !== undefined &&
            Number(bodyCustomerId) !== Number(customerId)
        ) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: 'customerId does not match the logged-in customer'
            });
        }

        if (
            !Number.isInteger(Number(bookId)) ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) <= 0
        ) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: 'Valid bookId and quantity are required'
            });
        }

        const book = await Book.findByPk(bookId, {
            transaction,
            lock: transaction.LOCK.UPDATE
        });

        if (!book) {
            await transaction.rollback();

            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        if (book.stock < Number(quantity)) {
            await transaction.rollback();

            return res.status(400).json({
                success: false,
                message: 'Insufficient book stock'
            });
        }

        const totalAmount = Number(book.price) * Number(quantity);

        const order = await Order.create({
            customerId,
            orderDate: new Date(),
            totalAmount,
            status: 'Pending'
        }, { transaction });

        await OrderItem.create({
            orderId: order.id,
            bookId: book.id,
            quantity: Number(quantity),
            price: book.price
        }, { transaction });

        await book.update({
            stock: book.stock - Number(quantity)
        }, { transaction });

        await transaction.commit();

        return res.status(201).json({
            success: true,
            message: 'Order placed successfully!',
            data: order
        });

    } catch (error) {
        await transaction.rollback();

        return res.status(500).json({
            success: false,
            message: 'Order could not be placed',
            error: error.message
        });
    }
};


// GET LOGGED-IN CUSTOMER ORDERS
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: {
                customerId: req.session.user.id
            },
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
            ],
            order: [['orderDate', 'DESC']]
        });

        res.status(200).json({
            success: true,
            message: 'Customer orders retrieved successfully',
            data: orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to retrieve orders',
            error: error.message
        });
    }
};

module.exports = {
    placeOrder,
    getMyOrders
};
