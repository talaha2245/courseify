import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { useAtom } from "jotai";
import { urlAtom , IsadminAtom ,loggedInAtom} from "../atoms/auth.atom";

const Login = () => {
  const navigate = useNavigate();
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [isadmin, setIsAdmin] = useState(false);
  const [urls, _] = useAtom(urlAtom);
  const [isadminatom , setIsAdminAtom ] = useAtom(IsadminAtom)
  const [ temp ,setloggedinStatus ] = useAtom(loggedInAtom)

  const Handleonsubmit = async () => {
    let Link = ""
    if (isadmin) {
      Link = urls + "/admin/login";
    } else {
      Link = urls + "/users/login";
    }
    console.log(Link)
    const response = await axios({
      method: "POST",
      url: Link,
      data: {
        username,
        password,
      },
      withCredentials: true,
    });
    console.log(response.data);
    alert(response.data.msg);
    if("sucessully login"==response.data.msg){
      console.log("navigte from teh admin")
      setIsAdminAtom(true)
      setloggedinStatus(true)
      navigate("/dashboard")
    }
    else if ("user logged in Sucessfully " == response.data.msg){
      setIsAdminAtom(false)
      console.log("navigated from the client")
      setloggedinStatus(true)
      navigate("/dashboard")
    }
  };
  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center px-4">
      <Header></Header>
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        {/* Header */}
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Welcome Back
        </h2>
        <p className="text-gray-500 text-center mt-2">
          Login to continue learning
        </p>

        {/* Form */}
        <div className="mt-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => {
                setusername(e.target.value);
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => {
                setpassword(e.target.value);
              }}
            />
          </div>
          {/* Role Selection */}
          <div className="flex items-center justify-center gap-6 mt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="role"
                value="user"
                className="accent-indigo-600"
                onClick={(e) => {
                  setIsAdmin(false);
                }}
              />
              <span className="text-sm text-gray-700 font-medium">User</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="role"
                value="admin"
                className="accent-indigo-600"
                onClick={(e) => {
                  setIsAdmin(true);
                }}
              />
              <span className="text-sm text-gray-700 font-medium">Admin</span>
            </label>
          </div>

          <button
            className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
            onClick={Handleonsubmit}
          >
            Login
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Don’t have an account?{" "}
          <span
            className="text-indigo-600 font-medium cursor-pointer"
            onClick={() => {
              navigate("/signup");
            }}
          >
            Sign up
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
