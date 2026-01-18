import { blogsModle } from "../../database/model/blogs.model.js"
import { userModle } from "../../database/model/users.model.js";




export const allBlogsWithTheUser = async () => {
    let allBlogs = await blogsModle.findAll({
        include: {
            model: userModle,
            attributes: ["name"]
        }
    })
    if (allBlogs.length > 0) {
        return allBlogs
    } else {
        return false
    }

} 