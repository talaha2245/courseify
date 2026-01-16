import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 px-10 py-10">
  <div className="flex flex-col md:flex-row justify-between gap-8">
    <div>
      <h2 className="text-2xl font-bold text-white">XCoursify</h2>
      <p className="mt-2 text-gray-400 max-w-sm">
        A modern platform to learn skills that matter and grow your career.
      </p>
    </div>

    <div className="flex gap-16">
      <div>
        <h4 className="font-semibold text-white mb-2">Platform</h4>
        <ul className="space-y-1 text-gray-400">
          <li>Courses</li>
          <li>Instructors</li>
          <li>Pricing</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-white mb-2">Company</h4>
        <ul className="space-y-1 text-gray-400">
          <li>About</li>
          <li>Careers</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>
  </div>

  <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
    © 2026 XCoursify. All rights reserved.
  </div>
</footer>

  )
}

export default Footer