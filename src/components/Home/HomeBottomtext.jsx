import React from 'react'
import { Link } from "react-router-dom";
const HomeBottomtext = () => {
  return (
    <div className='font-[Lausanne2] flex items-center justify-center gap-5  ' >
        <div className="uppercase hover:border-amber-400 hover:text-amber-400 border-4 leading-[6vw] pt-6 border-white rounded-full px-20">
  <Link to="/projects" className="text-[6vw] mt-5">
    Projects
  </Link>
</div>

       <div className="uppercase border-4 leading-[6vw] hover:border-amber-400 hover:text-amber-400  pt-6 border-white rounded-full px-20">
  <Link to="/Agence" className="text-[6vw] mt-5">
    Agence
  </Link>

        </div>
    </div>
  )
}

export default HomeBottomtext