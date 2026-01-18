


import { Router } from "express";
import { addUser, findUserById, getAllUsers, updatingUser, delitingUser } from "./users.service.js";

const router = Router()

router.post("/add-user", async (req, res) => {
    let userData = await addUser(req.body)
    if (userData) {
        res.json({ message: "user added" })
    } else {
        res.json({ message: "failed to add user" })
    }
})
router.get("/get-all-user", async (req, res) => {
    let allUsers = await getAllUsers()
    if (allUsers) {
        res.json({ allUsers })
    } else {
        res.json({ message: "no users found" })
    }
})

router.patch("/update-users/:id", async (req, res) => {
    let updateUser = await updatingUser(req.body, req.params.id)
    if (updateUser) {
        res.json({ message: "updated successfully" })
    } else {
        res.json({ message: "cannot find user or no data to replace with the old one" })
    }
})

router.get("/get-user-by-id/:id", async (req, res) => {
    let { id } = req.params
    let user = await findUserById(id)
    if (user) {
        res.json({ message: "ok", user })
    } else {
        res.json({ message: "user not found" })
    }
})


router.delete("/delete-user-by-id/:id", async (req, res) => {
    let { id } = req.params
    let deletUser = await delitingUser(id)
    if (deletUser) {
        res.json({ message: "user deleted successfully" })
    } else {
        res.json({ message: "user not found" })
    }
})
export default router