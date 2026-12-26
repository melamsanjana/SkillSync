const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ExchangeRequest = sequelize.define("ExchangeRequest", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    message: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    status: {
        type: DataTypes.ENUM("pending", "accepted", "rejected"),
        allowNull: false,
        defaultValue: "pending"
    }
}, {
    tableName: "exchange_requests",
    timestamps: true
});

module.exports = ExchangeRequest;