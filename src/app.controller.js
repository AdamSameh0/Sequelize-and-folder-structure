
import express from 'express'
import { connection, sync } from './database/connection.js'
import { userModle } from './database/model/users.model.js'
import { blogsModle } from './database/model/blogs.model.js'
import usersRouter from './modules/users/users.controller.js'
import blogsRouter from './modules/blogs/blogs.controller.js'
const app = express()

export const bootstrap = async () => {
   await connection()
   await sync()
   app.use(express.json())
   app.use("/users", usersRouter)
   app.use("/blogs", blogsRouter)

   app.listen(3000, () => {
      console.log("server is running");
   })
}                  