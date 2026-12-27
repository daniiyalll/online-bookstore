
const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const Customer = sequelize.define('Customer', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },

    password: {
        type: DataTypes.STRING,
        allowNull: false
    },

    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'customer'
    }

}, {
    tableName: 'customers',
    timestamps: true,

    // Q7: Automatically hash customer passwords
    hooks: {
        beforeCreate: async (customer) => {
            if (customer.password &&
                !/^\$2[aby]\$\d{2}\$/.test(customer.password)) {
                customer.password = await bcrypt.hash(
                    customer.password, 10
                );
            }
        },

        beforeUpdate: async (customer) => {
            if (customer.changed('password') &&
                customer.password &&
                !/^\$2[aby]\$\d{2}\$/.test(customer.password)) {
                customer.password = await bcrypt.hash(
                    customer.password, 10
                );
            }
        }
    }
});

module.exports = Customer;
