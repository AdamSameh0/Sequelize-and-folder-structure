import { where } from "sequelize";
import { userModle } from "../../database/model/users.model.js";

export const addUser = async (data) => {
    let { name } = data

    let userData = await userModle.create({ name })

    if (userData) {
        return true
    } else {
        return false
    }
}
export const getAllUsers = async () => {
    let allUsers = await userModle.findAll()
    if (allUsers.length > 0) {
        return allUsers
    } else {
        return false
    }
}

export const updatingUser = async (data, id) => {
    let updateUser = await userModle.update(data, { where: { id: id } })
    if (updateUser[0] == 1) {
        return true
    } else {
        return false
    }
}

export const findUserById = async (id) => {
    let user = await userModle.findByPk(id)
    if (user) {
        return user.dataValues
    } else {
        return false
    }
}


export const delitingUser = async (id) => {
    let deleteUser = await userModle.destroy({ where: { id: id } })
    if (deleteUser) {
        return true
    } else {
        return false
    }
}
