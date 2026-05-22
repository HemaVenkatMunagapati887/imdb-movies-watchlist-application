import React from 'react'

function Banner() {
  return (
    <div className='h-[20vh] md:h-[85vh] bg-cover bg-center flex items-end hover:scale-95 duration-300 hover:cursor-pointer'
    style={{backgroundImage:'Url(https://i.pinimg.com/736x/29/7d/e0/297de0761b0c756266d74ca50d03cc1d.jpg)'}}>
        <div className='text-white text-xl bg-blue-900 w-full text-center p-2 font-mono '>
            Avengers Endgame
        </div>
    </div>
  )
}

export default Banner