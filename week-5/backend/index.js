// start writing from here
import express from "express"
import dotenv from 'dotenv'
import { connectToDb } from "./db"
import UserRouter from "./routes/user"
import TodoRouter from "./routes/todo"
dotenv.config()
connectToDb()

const app = express()
app.use(express.json())
app.use("api/v1/user",UserRouter)
app.use("api/v1/todo",TodoRouter)

const port = process.env.port || 3001
app.listen(port,()=>{
    console.log("app is running at port" + port )
})