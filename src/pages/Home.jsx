import React from 'react'
import Video from "../components/Home/Video";
import Hometoptext from '../components/Home/Hometoptext';
import HomeBottomtext from '../components/Home/HomeBottomtext';
const Home = () => {
  return (
   <div>

 <div className='h-screen w-screen fixed '>
<Video/>

    </div>
    
<div className='h-screen w-screen pb-4 overflow-hidden  relative flex flex-col justify-between'>
<Hometoptext/>
<HomeBottomtext/>
</div>

   </div>
  )
}

export default Home