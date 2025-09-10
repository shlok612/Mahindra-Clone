import React from 'react'
import { FaLocationArrow } from "react-icons/fa6";

const Button=({title,id,leftIcon,onClick})=> {
  return (
    <button id={id} 
    onClick={onClick} 
    className='group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-yellow-100 px-7 py-3 text-black flex-center gap-1 text-xl mt-10 transition-shadow
      duration-300
      hover:shadow-[0_0_15px_6px_rgba(255,215,0,0.7)]
      focus:outline-none
      focus:ring-2
      focus:ring-yellow-300
      cursor-pointer'>
      <FaLocationArrow/>
      <span className='relative incline-flex overflow-hidden text-xl uppercase'> {title}</span>
    </button>
  )
}

export default Button
