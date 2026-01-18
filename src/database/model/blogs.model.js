
import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";

export const blogsModle = sequelize.define("blogs", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.STRING,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "users",
            key: "id"
        }
    }
})