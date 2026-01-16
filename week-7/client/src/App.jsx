// firstly, Don't get overwhelmed and if you are then go with client-easy.
import Login from "./pages/Login";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import RenderCourse from "./components/RenderCourse";
import { useState } from "react";
import NavDashboard from "./components/NavDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AddCourse from "./pages/AddCourse";
import Allcourses from "./pages/Allcourses";
function App() {
  const [course , setcoursedata] = useState({
      title: "Full Stack MERN Development",
      description:
        "Learn MERN stack from scratch with real-world projects and deployment.",
      price: 4999,
      imageLink: "src/image/aiml_course.png",
      published: true,
    })
  return (
    <>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/signup" element={<Signup></Signup>}></Route>
        <Route path="/dashboard" element={<AdminDashboard></AdminDashboard>}></Route>
        <Route path="/addcourse" element={<AddCourse></AddCourse>}></Route>
        <Route path="/allcourses" element= {<Allcourses></Allcourses>}></Route>
      </Routes>
      {/* <Login></Login> */}
      {/* <Signup></Signup> */}
      {/* <RenderCourse props = {course}></RenderCourse> */}
      {/* <NavDashboard></NavDashboard> */}
      {/* <AdminDashboard></AdminDashboard> */}
      {/* <AddCourse></AddCourse> */}
    </>
  );
}

export default App;
