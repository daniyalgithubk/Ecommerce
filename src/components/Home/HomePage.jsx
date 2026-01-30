import React from 'react'

const HomePage = () => {
  return (
    <div
      className="bg-cover bg-center flex flex-col items-center justify-center pt-20 pb-12"
      style={{
        backgroundImage: `url(/Images/home2.jpg)`,
        minHeight: 'calc(100vh - 8rem)' // adjust 8rem to Navbar+Footer height
      }}
    >
      <h1 className="text-center text-4xl font-bold text-amber-300 mb-8">
        Home Page
      </h1>
      {/* Add cards or other content here */}
    </div>
  )
}

export default HomePage
