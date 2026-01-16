import React, { useEffect, useState } from "react";
import RenderCourse from "../components/RenderCourse";
import NavDashboard from "../components/NavDashboard";
import axios from "axios";
import { useAtom } from "jotai";
import { urlAtom } from "../atoms/auth.atom";
import { useNavigate } from "react-router-dom";

const Allcourses = () => {
    const navigate = useNavigate()
  const [courses, setcourse] = useState([]);
  const [loading, setloading] = useState(false);
  const [urls] = useAtom(urlAtom);
  const [serchquery, setsearchquery] = useState("");
  const allcourses = async () => {
    ///all/courses
    const response = await axios({
      url: urls + "/all/courses",
      method: "POST",
      data: {
        title: serchquery,
      },
      withCredentials: true,
    });
    if (response.data.msg == "sucess") {
      console.log(response.data.Allcourse);
      setcourse(response.data.Allcourse);
    }
  };
  useEffect(() => {
    allcourses();
  }, [serchquery]);
  if (loading) {
    return <> loading ....</>;
  }
  return (
    <div className="min-h-screen bg-gray-50">
      <NavDashboard />

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Go Back Button */}
        <div className="mb-6">
          <button
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 
                     font-medium px-4 py-2 rounded-lg border border-gray-300 
                     hover:bg-gray-100 transition"
                     onClick={()=>{
                        navigate("/dashboard")
                     }}
          >
            ← Go Back
          </button>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-10 tracking-tight">
          All Courses
        </h1>

        {/* Search Input */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search for a course..."
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     shadow-sm bg-white text-gray-800"
            onChange={(e) => {
              setsearchquery(e.target.value);
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <RenderCourse key={course.id} props={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Allcourses;
