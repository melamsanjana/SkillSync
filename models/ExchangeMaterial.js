const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ExchangeMaterial = sequelize.define("ExchangeMaterial", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    exchangeTopicId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    fileName: {
        type: DataTypes.STRING,
        allowNull: false
    },

    filePath: {
        type: DataTypes.STRING,
        allowNull: false
    },

    uploadedBy: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: "exchange_materials",
    timestamps: true
});

module.exports = ExchangeMaterial;