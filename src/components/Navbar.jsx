import React from 'react'

const Navbar = () => {
  return (
    <div className="bg-white shadow-md h-16 flex items-center justify-around px-4">
      {/* Logo Section */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold">JeevanSetu</h1>
        <img 
          src="https://res.cloudinary.com/doficc2yl/image/upload/v1757059726/images_2_xsgmv0.png" 
          alt="logo" 
          className="h-10 w-auto"
        />
      </div>

      {/* Middle Image */}
      <div>
        <img 
          src="https://res.cloudinary.com/doficc2yl/image/upload/v1757059932/azadi_mahotsav_rbo8lj.svg" 
          alt="azadi mahotsav" 
          className="h-12 w-auto"
        />
      </div>

      {/* Language + Buttons */}
      <div className="flex items-center gap-6">
        <div className="px-3 py-1 bg-yellow-600 rounded">English</div>
        <div className="flex gap-3 items-center">
          <button className="px-4 py-1 bg-yellow-500 rounded hover:bg-yellow-600">
            Patient
          </button>
          <button className="px-4 py-1 bg-yellow-500 rounded hover:bg-yellow-600">
            Doctor
          </button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
