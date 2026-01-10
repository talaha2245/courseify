//  start writing your code from here
import express from "express"
import { handlelogin, handlelogout, handleSingup } from "../middleware/user"
UserRouter = express.Router()
UserRouter.post("/singup",handleSingup)
UserRouter.post("/login",handlelogin)
UserRouter.post("/logout",handlelogout)
export default UserRouter