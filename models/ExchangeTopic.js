const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ExchangeTopic = sequelize.define("ExchangeTopic", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    exchangeRequestId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    completedBy: {
        type: DataTypes.INTEGER,
        allowNull: true
    },

    completedAt: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    tableName: "exchange_topics",
    timestamps: true
});

module.exports = ExchangeTopic;