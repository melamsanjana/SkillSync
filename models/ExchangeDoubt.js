const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ExchangeDoubt = sequelize.define("ExchangeDoubt", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    exchangeTopicId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    askedBy: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    question: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    reply: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    repliedBy: {
        type: DataTypes.INTEGER,
        allowNull: true
    },

    repliedAt: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    tableName: "exchange_doubts",
    timestamps: true
});

module.exports = ExchangeDoubt;