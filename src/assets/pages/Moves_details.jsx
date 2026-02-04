import React, { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { comingSoonMovies, trendingMovies } from '../constant/data';
import { FaCirclePlay } from "react-icons/fa6";



function Moves_details() {
  const pathnameId = window.location.pathname.split("/")[2]

  let resultid = 0
  let resultid2 = 0



  const movieId=comingSoonMovies.find((items) => items.id === parseInt(pathnameId))
  const movieId1=trendingMovies.find((items) => items.id === parseInt(pathnameId))

  useEffect(()=>{
// console.log(pathnameId, movieId, movieId)
},[])
    if (!movieId && !movieId1) {
        return (
            <div className='bg-[#070708] min-h-screen flex items-center justify-center flex-col gap-4'>
                <p className='text-white text-2xl'>Course not found</p>
                <button 
                    onClick={() => navigate('/courses')}
                    className='bg-black text-white px-6 py-3 rounded-lg'>
                    Back to Courses
                </button>
            </div>
        );
    }
    else{
      movieId && (resultid = movieId);
      movieId1 && (resultid2=movieId1);
    }
  return (
    <section className="w-screen h-full mt-24 p-10 bg-gradient-to-br from-[#1a2f3a] via-[#0f1f24] 
        flex items-center justify-center">
        <div className="w-[35%] h-full flex items-center justify-center">
          <div className="w-[90%] h-[90%] bg-fuchsia-500 rounded-lg">
            <img 
              src={resultid ? resultid?.image : resultid2?.image} 
              alt={resultid ? resultid?.title : resultid2?.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="w-[50%] h-full p-10 overflow-y-auto">
          <div className="flex justify-between mb-5 items-center">
            <h1 className="text-white text-4xl font-bold">{resultid ? resultid?.title : resultid2?.title}</h1>
            <div className="flex items-center gap-2 bg-yellow-500 px-4 py-2 rounded">
              <FaStar className="text-white" />
              <p className="text-white font-bold">{resultid ? resultid?.rating : resultid2?.rating}</p>
            </div>
          </div>
          
          <div className="flex gap-4 mb-5">
            <span className="text-gray-400 w-fit h-fit">{resultid ? resultid?.year : resultid2?.year}</span>
            <span className="text-gray-400 w-fit h-fit border-l border-gray-500 pl-4">
              {resultid ? resultid?.duration : resultid2?.duration}
            </span>
            <span className="text-gray-400 w-fit h-fit border-l border-gray-500 pl-4">
              {resultid ? resultid?.ageRating : resultid2?.ageRating}
            </span>
          </div>
          
          <div className="h-auto">
            <div className="text-white h-fit border-b-2 border-gray-500 pb-2 mb-5">
              <ul className="flex justify-around text-lg font-bold">
                <li className="hover:border-b-2 border-red-600 pb-2">
                  <a href="">OVERVIEW</a>
                </li>
                <li className="hover:border-b-2 border-red-600 pb-2">
                  <a href="">TRAILERS & MORE</a>
                </li>
                <li className="hover:border-b-2 border-red-600 pb-2">
                  <a href="">MORE LIKE THIS</a>
                </li>
                <li className="hover:border-b-2 border-red-600 pb-2">
                  <a href="">DETAILS</a>
                </li>
              </ul>
            </div>
            
            <div>
                <p className="text-2xl font-bold text-white">description</p>
              <p className="text-gray-300 leading-relaxed mb-5">
                {resultid ? resultid?.description : resultid2?.description}
              </p>
            </div>
            
            <div className="mt-5 text-white space-y-3">
              <div className="flex gap-2">
                <span className="text-gray-400 font-semibold min-w-[120px]">Starring:</span>
                <span className="text-gray-300">{resultid ? resultid?.cast : resultid2?.cast}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-gray-400 font-semibold min-w-[120px]">Created by:</span>
                <span className="text-gray-300">{resultid ? resultid?.director : resultid2?.director}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-gray-400 font-semibold min-w-[120px]">Genre:</span>
                <span className="text-gray-300">{resultid ? resultid?.genre : resultid2?.genre}</span>
              </div>
            </div>
            
            <div className="mt-8">
              <h2 className="text-white font-bold text-xl mb-4">Related Movies</h2>
              <div className="flex gap-4">
                {trendingMovies.slice(0, 5).map((movie, index) => (
                  <div key={index} className="w-[150px] h-[220px] rounded-lg ">
                    <img 
                      src={ movie.image} 
                      alt={ movie.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform"/>
                  </div>
                ))}
              </div>
            </div>
          </div>
              <div className="gap-2 bg-red-700 w-50 h-12 mt-10 text-whitetext-lg font-bold text-white flex items-center justify-center text-2xl rounded-lg ">
                    <p>Watch new</p><FaCirclePlay className="flex"/>
        </div>
        </div>
    </section>
  )
}

export default Moves_details;