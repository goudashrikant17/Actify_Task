import React from 'react'

const NotFound = () => {
  return (
    <div className="h-screen w-full fixed flex flex-col items-center justify-center bg-gray-100 text-gray-800">
      <h1 className="text-9xl font-bold">404</h1>
      <p className="text-2xl mt-4">Page Not Found</p>
      <p className="mt-2 text-gray-600">The page you're looking for doesn't exist.</p>
    </div>
  )
}

export default NotFound
