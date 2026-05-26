// import React from 'react'

import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="flex justify-between mt-5">
      <div>
        <h1>Logo</h1>
      </div>
      <div className="flex gap-5">
        <Link to={'/login'}><button className="bg-gray-400 p-2 rounded">Login</button></Link>
        <Link to={'/signup'}><button className="bg-gray-400 p-2 rounded">SignUp</button></Link>
      </div>
    </div>
  )
}

export default Home
