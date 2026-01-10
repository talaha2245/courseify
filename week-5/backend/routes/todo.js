//  start writing your code from here
import express from "express"
import { handleAddTodo, handleDeleteTodo } from "../middleware/user"
TodoRouter = express.Router()
TodoRouter.post("/addtodo",handleAddTodo)
TodoRouter.post("/deletetodo",handleDeleteTodo)
export default TodoRouter;