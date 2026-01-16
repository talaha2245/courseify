import React, { useState } from 'react'
import { useAtom } from 'jotai'
import { imageurlAtom } from '../atoms/auth.atom'
import { urlAtom } from '../atoms/auth.atom'
import axios from 'axios'
import Header from '../components/Header'
import { useNavigate } from 'react-router-dom'

const AddCourse = () => {
    const navigate = useNavigate()
    const [coursetitle , setcoursetitle] = useState("")
    const [coursedesc , setcoursedesc] = useState("")
    const [coursePrice , setcourePrince] = useState("")
    const [courselink , setcourseLink] = useState("")
    const [imageurls , seturls] = useAtom(imageurlAtom)
    const [urls , _] = useAtom(urlAtom)

    const handleSubmit = async ()=>{
        // we iwll make the correct tink 
        // ignore all bs stuff 

        const response = await axios({
            url: urls + "/admin/courses",
            method:"POST",
            data:{
                title: coursetitle,
                description: coursedesc,
                price: coursePrice,
                imageLink: imageurls[Math.floor(Math.random() * 5) ],
                published: true,
            },
            withCredentials:true,
        })
        alert(response.data.msg)
        if(response.data.msg == "couse created sucessfully"){
          navigate("/dashboard")
        }
    }
    
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <Header></Header>
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">
        
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Add New Course
        </h1>

        {/* Form */}
        <div className="space-y-5">

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Course Title
            </label>
            <input
              type="text"
              placeholder="Enter course title"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e)=>{
                setcoursetitle(e.target.value)
              }}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows="4"
              placeholder="Enter course description"
              onChange={(e)=>{
                setcoursedesc(e.target.value)
              }}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Price (₹)
            </label>
            <input
              type="number"
              placeholder="Enter price"
              onChange={(e)=>{
                setcourePrince(e.target.value)
              }}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Image Link */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Image Link
            </label>
            <input
              type="text"
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e)=>{
                setcourseLink(e.target.value)
              }}
            />
          </div>

          {/* Published */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              className="w-5 h-5 accent-blue-600"
            />
            <span className="text-sm font-medium text-gray-700">
              Publish Course
            </span>
          </div>

          {/* Button */}
          <button
          onClick={handleSubmit}

            className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded-lg hover:bg-blue-700 transition-all"
          >
            Add Course
          </button>

        </div>
      </div>
    </div>
  )
}

export default AddCourse
