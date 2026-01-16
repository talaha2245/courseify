import React from 'react'

const Body = () => {
  return (
   <>
  <div className="w-full h-3/4 bg-gray-400 flex items-center justify-around px-12">
    
    {/* Motivation Section */}
    <div
      id="motivation"
      className="bg-green-400 w-1/3 h-full flex flex-col justify-center gap-6 p-8 rounded-xl"
    >
      <h1 className="text-4xl font-bold text-gray-900">
        Learn and just be A head
      </h1>

      <p className="text-lg text-gray-800">
        just be the top 1% 
        dont search for the jobs
        <br />
         let the jobs search for you 
      </p>

      <div className="flex gap-4">
        <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
          Get Started
        </button>

        <button className="border border-black px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">
          Learn More
        </button>
      </div>
    </div>

    {/* Image Section */}
    <div
      id="someimage"
      className="bg-red-200 w-1/3 h-full flex items-center justify-center rounded-xl"
    >
      <img
        src="https://images.unsplash.com/photo-1587620962725-abab7fe55159"
        alt="Coding illustration"
        className="w-full h-full object-cover rounded-xl"
      />
    </div>

  </div>
</>

  )
}

export default Body