const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const UserSkill = sequelize.define("UserSkill", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    type: {
        type: DataTypes.ENUM("offered", "wanted"),
        allowNull: false
    }
}, {
    tableName: "user_skills",
    timestamps: true
});

module.exports = UserSkill;