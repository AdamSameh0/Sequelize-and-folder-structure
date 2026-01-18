import { blogsModle } from "./blogs.model.js";
import { userModle } from "./users.model.js";



userModle.hasMany(blogsModle, {
    foreignKey: {
        name: "userId"
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
})

blogsModle.belongsTo(userModle, {
    foreignKey: {
        name: "userId"
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
})

export { blogsModle, userModle }