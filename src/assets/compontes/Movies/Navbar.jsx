import React from 'react'
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';


function Navbar() {
  return (
    <nav className='w-full h-24 flex justify-between bg-gradient-to-br from-[#1a2f3a] via-[#0f1f24] to-[#18181b] border-b-1 border-gray-300 fixed top-0 z-10'>
      <div className='flex items-center gap-15 w-[75%] p-6 '>
        <div>
          <h1 className='font-bold text-3xl text-white'>logo</h1>
        </div>
        <ul className='flex gap-8 text-2xl font-light text-gray-300'>
          <li className=''>
            <Link to="/">Home
            </Link>
          </li>
          <li><a href="">Tv Shows</a></li>
          <li><a href="">Movies</a></li>
          <li><a href="">New & Papular</a></li>
          <li><a href="">My list</a></li>
        </ul>
      </div>

      <div className=' w-[35%] h-25 flex items-center p-5 flex justify-around'>
        <div className='relative'>
          <input type="text" className='bg-[#151924] w-80 text-white h-10 rounded-full px-10 border-1 border-gray-700 outline-0' placeholder='Search'/>
      <FaSearch className='absolute top-3 left-3 text-gray-500 cursor-pointer'/>
        </div>
      
      <div className='bg-amber-600 w-20 h-20 rounded-full'>
        {/* <img src="" alt=""/> */}
      </div>
      </div>
    </nav>
  )
}

export default Navbar