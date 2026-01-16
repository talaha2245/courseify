import React from 'react'
import { useAtom  } from "jotai";
import { loggedInAtom } from '../atoms/auth.atom';
import { useNavigate } from 'react-router-dom';


const Header = () => {
  const navigate = useNavigate()
    const [loggedin , _] = useAtom(loggedInAtom)
  return (
   <header className="fixed top-0 left-0 w-full h-20 bg-white border-b z-50 flex items-center px-10">
      <div className="flex justify-between w-full items-center">
        <h1 className="text-2xl font-bold text-indigo-600">Courseify</h1>

        <nav className="space-x-6 text-gray-600 font-medium">
          <button className="p-2 bg-green-400 rounded-lg shadow-2xl font-bold text-xl"
          onClick={()=>{
            navigate("/")
          }

          }>
            Home
          </button>
          {!loggedin && (
            <button className="p-2 bg-green-400 rounded-lg shadow-2xl font-bold text-xl"
            onClick={()=>{
              console.log("send to login route")
              navigate("/login")
            }}>
              Login
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header