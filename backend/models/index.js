
const Customer = require('./Customer');
const Book = require('./Book');
const Order = require('./Order');
const OrderItem = require('./OrderItem');

// One Customer can have many Orders
Customer.hasMany(Order, {
    foreignKey: 'customerId',
    as: 'orders'
});

Order.belongsTo(Customer, {
    foreignKey: 'customerId',
    as: 'customer'
});

// One Order can have many OrderItems
Order.hasMany(OrderItem, {
    foreignKey: 'orderId',
    as: 'items'
});

OrderItem.belongsTo(Order, {
    foreignKey: 'orderId',
    as: 'order'
});

// One Book can appear in many OrderItems
Book.hasMany(OrderItem, {
    foreignKey: 'bookId',
    as: 'orderItems'
});

OrderItem.belongsTo(Book, {
    foreignKey: 'bookId',
    as: 'book'
});

module.exports = {
    Customer,
    Book,
    Order,
    OrderItem
};
