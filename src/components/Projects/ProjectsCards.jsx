import React from 'react'

const ProjectsCards = (props) => {
  return (
    
   <>
   
    <div className='w-1/2 group h-full relative transition-all rounded-none hover:rounded-[4vw] overflow-hidden '>
    
    <img className='h-full w-full object-cover' src={props.image1} alt="" />

<div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 bg-black/10 h-full w-full'>
  <h2 className='text-3xl font-[Lausanne-300] border-2 text-white border-white rounded-full font-bold'>VOIR LE PROJETS</h2>
</div>

    </div>
    

     <div className='w-1/2 group h-full relative transition-all rounded-none hover:rounded-[4vw] overflow-hidden '>
    
    <img className='h-full w-full object-cover' src={props.image2} alt="" />

<div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 bg-black/10 h-full w-full'>
  <h2 className='text-3xl font-[Lausanne-300] border-2 text-white border-white rounded-full font-bold'>VOIR LE PROJETS</h2>
</div>

    </div>
   </>
    

  )
}

export default ProjectsCards