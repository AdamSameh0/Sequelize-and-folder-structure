import { Router } from "express";
import { allBlogsWithTheUser } from './blogs.service.js'
const router = Router()
router.get("/get-all-blogs-with-the-user", async (req, res) => {
    const allBlogs = await allBlogsWithTheUser()
    if (allBlogs) {
        res.json({ allBlogs })
    } else {
        res.json({ message: "no blogs found" })
    }
})


export default router