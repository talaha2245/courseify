import React, { useEffect, useState } from "react";
import NavDashboard from "../components/NavDashboard";
import RenderCourse from "../components/RenderCourse";
import axios from "axios";
import { useAtom } from "jotai";
import { IsadminAtom, urlAtom } from "../atoms/auth.atom";

const AdminDashboard = () => {
  const [loading, setloading] = useState(true);
  const [isadmin, temp2] = useAtom(IsadminAtom);
  const [url, temp] = useAtom(urlAtom);
  const [course, setcoursedata] = useState([]);
  const Getallcourses = async () => {
    // if he is a user he should also have the option to buy the fiffrent course

    // we will also implemt the serch parmater on input uisng debouncing
    let Link = "";
    if (isadmin) {
      Link = url + "/admin/courses";
    } else {
      Link = url + "/users/purchasedCourses";
    }
    console.log(Link);
    const response = await axios({
      url: Link,
      method: "GET",
      withCredentials: true,
    });
    console.log(response.data);
    if (response.data.msg == "sucessfully recived data") {
      setcoursedata(response.data.Allcourse);
    }
    console.log(response.data.Allcourse);
  };
  useEffect(() => {
    Getallcourses();
    setloading(false);
  }, []);

  if (loading) {
    return <>loading ...</>;
  }
  return (
    <div className="min-h-screen flex flex-col gap-10 bg-gray-50 px-6 py-4">
      <NavDashboard />
      <div className="flex flex-col items-center">
        <div>
          <h1 className="font-semibold text-3xl text-gray-800 tracking-wide">
            Your Courses
          </h1>
        </div>

        <div
          id="rendering"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full max-w-6xl"
        >
          {course.length > 0 ? (
            course.map((data) => <RenderCourse key={data.id} props={data} />)
          ) : (
            <div className="col-span-full flex justify-center">
              <h1 className="text-gray-600 text-lg font-medium">
                Please add some courses
              </h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
