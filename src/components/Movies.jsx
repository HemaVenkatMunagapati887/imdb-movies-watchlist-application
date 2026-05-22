import React, { useEffect } from 'react'
import MovieCards from './MovieCards'
import axios from 'axios' 
import { useState } from 'react'
import Pagination from './Pagination'

function Movies({handleAddtoWatchList,handleRemoveFromWatchList,watchlist}) {

  const [movies , setMovies] = useState([])
  const [pageNo , setPageNo] = useState(1)

  const handlePrev = ()=>{
        if(pageNo===1){
            setPageNo(pageNo)
        }
        else{
            setPageNo(pageNo-1)
        }
   
    }


    const handleNext = ()=>{
        setPageNo(pageNo+1)
    }

  useEffect(()=>{
    axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=b75d933897546adde9297f6b0f5d3281&language=en-US&page=${pageNo}`).then(function(res){
      console.log(res.data.results)
      setMovies(res.data.results)
    })
  },[pageNo])

  return (
    <div className='p-4'>
        <div className='text-2xl font-bold text-center'>
          Trending Movies
        </div>

        <div className='flex flex-row justify-around  m-2 flex-wrap m-10px gap-10'>
            {movies.map((movieObj)=>{
              return <MovieCards  key={movieObj.id} movieObj={movieObj} poster_path={movieObj.poster_path} name={movieObj.original_title} handleAddtoWatchList={handleAddtoWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList} watchlist={watchlist} />
           })}
          
        </div>

        <Pagination pageNo={pageNo} handleNext={handleNext} handlePrev={handlePrev}/>
    </div>
  )
}

export default Movies

