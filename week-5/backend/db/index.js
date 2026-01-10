//  start writing from here
import mongoose from "mongoose";

export const connectToDb = () => {
  mongoose
    .connect("mongodb://localhost:27017/todos")
    .then((res) => {
      console.log("connected");
    })
    .catch((err) => {
      console.log("error connection ");
    });
};

const Userschema = new mongoose.Schema({
  username: String,
  password: {
    type: String,
    required: true,
    minlength: 5,
  },
  todos: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "todos",
  },
});

const TodoSchema = new mongoose.Schema({
  title: String,
  desc: String,
});

export const User = mongoose.model("user", Userschema);
export const Todo = mongoose.model("Todos", TodoSchema);
