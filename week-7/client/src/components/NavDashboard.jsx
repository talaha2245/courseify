import React, { useState } from "react";
import { FaPerson } from "react-icons/fa6";
import { useAtom } from "jotai";
import { IsadminAtom , urlAtom , loggedInAtom} from "../atoms/auth.atom";
import { useNavigate } from "react-router-dom";
import axios  from "axios";


const NavDashboard = () => {
  const navigate = useNavigate()
  const [user, setuser] = useState("talaha");
  const [admin,setadmin] = useAtom(IsadminAtom)
  const [urls, _]  =  useAtom(urlAtom)
  const [temp , setloggedinStatus] = useAtom(loggedInAtom)

  
  const handleLogout = async()=>{
    let Link = urls + "/auth/logout"
    const response = await axios({
      url:Link,
      method:"POST"
    })
    alert(response.data.msg)
    if(response.data.msg == "logged out sucessfully"){
      setloggedinStatus(false)
      navigate("/login")
    }

  }

  return (
    <div>
      <nav className="h-20 w-full bg-gray-300 flex border rounded-lg items-center justify-between p-10">
        <div className="bg-gray-200 rounded-full p-5 border border-green-200 flex felx-col items-center gap-2">
          <FaPerson />
          {user}
        </div>
        <div className="text-xl font-bold shandow-lg">
          <p>Welcome back {user}</p>
        </div>
        <div className="flex flex-row gap-4">
          {admin ? <button className="bg-green-400 hover:bg-green-600 rounded-xl p-4 font-extrabold text-xl shadow border"
          onClick={()=>{
            navigate("/addcourse")
          }}>
            Create Course
          </button> :<button className="bg-green-400 hover:bg-green-600 rounded-xl p-4 font-extrabold text-xl shadow border"
          onClick={()=>{
            navigate("/allcourses")
          }}>
            All Course
          </button> }
          <button className="bg-green-400 hover:bg-green-600 rounded-xl p-4 font-extrabold text-xl shadow border"
          onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default NavDashboard;
