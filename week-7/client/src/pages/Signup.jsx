import React from "react";
import { useState } from "react";
import axios from "axios";
import { useAtom } from "jotai";
import { urlAtom } from "../atoms/auth.atom";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";



const Signup = () => {
  const navigate = useNavigate()
    const [username , setusername] = useState("")
    const [password , setpassword] = useState("")
    const [isadmin , setIsAdmin] = useState(false)
    const [url,seturl] = useAtom(urlAtom)
    const handleOnClick = async ()=>{
        let Link = ""
        if(isadmin){
            Link = url + "/admin/signup"
        }
        else{
            Link = url + "/users/signup"
        }
        const response = await axios({
            method : "POST",
            url : Link,
            data:{
                username,
                password
            }
        })

        alert(response.data.msg + " please login")
        navigate("/login")
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Header></Header>
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h2>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter username"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>{
                setusername(e.target.value)


            }}
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>{
                setpassword(e.target.value)
            }}
          />
        </div>

        {/* Admin Toggle */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Account Type
          </label>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="admin" className="accent-blue-600" 
              onClick={(e)=>{
                setIsAdmin(false)
              }}/>
              <span className="text-sm text-gray-700"
              >User</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="admin" className="accent-blue-600" 
              onClick={(e)=>{
                setIsAdmin(true)
              }}/>
              <span className="text-sm text-gray-700">Admin</span>
            </label>
          </div>
        </div>

        {/* Button */}
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        onClick={handleOnClick}>
          Sign Up
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account? <span className="text-blue-600 cursor-pointer"
          onClick={(e)=>{
            navigate("/login")
          }}
          >Login</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
