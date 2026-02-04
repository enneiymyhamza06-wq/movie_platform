import React from 'react'
import { BsEmojiWinkFill } from "react-icons/bs";
import { IoChevronBackSharp, IoChevronForward } from "react-icons/io5";
import { FaFire } from "react-icons/fa6";
import { comingSoonMovies, trendingMovies } from '../constant/data';
import { FaStar } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';



function Home() {
  const navigate = useNavigate();
  return (
    <>
      <section className="flex-col mt-18 min-h-screen bg-gradient-to-br from-[#1a2f3a] via-[#0f1f24] to-[#18181b]
       text-white items-center flex justify-center">
        <div className='w-[90%] pt-10 gap-2'>
          
          <div className='flex justify-between p-5'>
            <div className='flex gap-2 items-center'>
              <BsEmojiWinkFill className='text-yellow-400 text-2xl'/>
              <p className='text-xl'>Coming soon</p>
            </div>
            
            <div className='flex text-3xl gap-3'>
              <IoChevronBackSharp className='border-2 rounded-full w-10 h-10 p-2 cursor-pointer hover:bg-gray-800 transition'/>
              <IoChevronForward className='border-2 rounded-full w-10 h-10 p-2 cursor-pointer hover:bg-gray-800 transition'/>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-16">
            {comingSoonMovies.map((movie) => (
              <div key={movie.id} className="cursor-pointer">
                  <img 
                   onClick={()=>{
                            // localStorage.setItem("movieId",movie.id)
                            navigate(`/movie/${movie.id}`)  
                            // localStorage.removeItem("movie_prt_2_Id")                     
                        }}
                    src={movie.image} 
                    alt={movie.title} 
                    className='w-full h-80 object-cover rounded-2xl hover:scale-105 transition-transform'
                  />
                
                
                <div>
                  <p className="text-gray-400 text-xs mt-2 flex items-center gap-1">
                    <FaStar className='text-yellow-400'/> {movie.rating} • {movie.reviews} reviews
                  </p>
                  <h3 className="text-white text-sm font-medium mt-1">{movie.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className='flex justify-between p-5'>
            <div className='flex gap-2 items-center'>
              <FaFire className='text-2xl text-orange-400'/>
              <p className='text-xl'>Trending Movies</p>
            </div>
            
            <div className='flex text-3xl gap-3'>
              <IoChevronBackSharp className='border-2 rounded-full w-10 h-10 p-2 cursor-pointer hover:bg-gray-800 transition'/>
              <IoChevronForward className='border-2 rounded-full w-10 h-10 p-2 cursor-pointer hover:bg-gray-800 transition'/>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 pb-10">
            {trendingMovies.map((movie) => (
              <div key={movie.id} className="cursor-pointer">
               
                  <img 
                    onClick={()=>{
                            // localStorage.setItem("movie_prt_2_Id",movie.id)
                            // localStorage.removeItem("movieId")
                            navigate(`/movie/${movie.id}`)                       
                        }}
                    src={movie.image} 
                    alt={movie.title} 
                    className='w-full h-80 object-cover rounded-2xl hover:scale-105 transition-transform'
                  />
             
                
                <div>
                  <p className="text-gray-400 text-xs mt-2 flex items-center gap-1">
                    <FaStar className='text-yellow-400'/> {movie.rating} • {movie.reviews} reviews
                  </p>
                  <h3 className="text-white text-sm font-medium mt-1">{movie.title}</h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}

export default Home
