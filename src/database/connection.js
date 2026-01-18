import { Sequelize } from "sequelize"
import { databaseName, dataBasePassword, databaseUser } from "../../config/env.service.js";


export const sequelize = new Sequelize(databaseName, databaseUser, dataBasePassword, {
    host: 'localhost',
    dialect: "mysql"
})

export const connection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

export const sync = async () => {
    try {
        const { userModle } = await import("./model/users.model.js");
        const { blogsModle } = await import("./model/blogs.model.js");
        await import("./model/relation.js")
        await sequelize.sync();
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}