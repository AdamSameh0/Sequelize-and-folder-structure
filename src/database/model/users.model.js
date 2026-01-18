import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";
export const userModle = sequelize.define("users", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
})