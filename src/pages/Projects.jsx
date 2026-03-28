import React from "react";
import ProjectsCards from "../components/Projects/ProjectsCards";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from 'gsap/all'
import gsap from 'gsap'
const Projects = () => {
  const projects = [
    {
      image1:
        "https://images.unsplash.com/photo-1547097465-21d286cfd973?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
      image2:
        "https://images.unsplash.com/photo-1683036862622-75bf5c1a785e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8eW91bmclMjB3b21hbnxlbnwwfHwwfHx8MA%3D%3D",
    },

    {
      image1:
        "https://plus.unsplash.com/premium_photo-1664015982598-283bcdc9cae8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bWVufGVufDB8fDB8fHww",
      image2:
        "https://images.unsplash.com/photo-1762883469110-cc07660a8036?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
    },

    {
      image1:
        "https://images.unsplash.com/photo-1692046394684-804459bffa71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2Fja3xlbnwwfHwwfHx8MA%3D%3D",
      image2:
        "https://plus.unsplash.com/premium_photo-1675432656807-216d786dd468?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YW5pbWFsfGVufDB8fDB8fHww",
    },

    {
      image1:
        "https://images.unsplash.com/photo-1706290900213-4c54cfc8cd8a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D",
      image2:
        "https://images.unsplash.com/photo-1606205811538-fc3b5e94ee69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8",
    },

    {
      image1:
        "https://plus.unsplash.com/premium_photo-1666721922432-49f64a5db919?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFuaW1hbHxlbnwwfHwwfHx8MA%3D%3D",
      image2:
        "https://images.unsplash.com/photo-1588167056547-c183313da47c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
    },

    {
      image1:
        "https://images.unsplash.com/photo-1670100054273-7371cf0816e3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
      image2:
        "https://plus.unsplash.com/premium_photo-1682090162539-97d00cc43132?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8",
    },

    {
      image1:
        "https://images.unsplash.com/photo-1570649857669-4ad9f896435d?q=80&w=467&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      image2:
        "https://images.unsplash.com/photo-1692854913323-d648bb3662a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMzfHx8ZW58MHx8fHx8",
    },
  ];

gsap.registerPlugin(ScrollTrigger)

//  useGSAP(function () {
//     gsap.from('.hero', {
//       height: '30px',
//       stagger: {
//         amount: 0.4
//       },
//       scrollTrigger: {
//         trigger: '.fun',
//         start: 'top 100%',
//         end: 'top -140%',
//         scrub: true
//       }
//     })
//   })


useGSAP(() => {
  gsap.utils.toArray('.hero').forEach((el) => {
    gsap.from(el, {
      scaleY: 0,
      transformOrigin: "top",
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        end: "top 30%",
        scrub: true,
      }
    });
  });
}, []);






  return (
    <div>
      <div className=" pt-[40vh]">
        <h1 className="text-black font-bold text-[12vw] font-[Lausanne-500]">
          PROJETS
        </h1>
      </div>

      <div className="fun  -mt-16 ">
        {projects.map(function (elem,idx) {
          return <div key={idx} className='hero w-full h-[80vh]  flex mb-4 gap-2 overflow-hidden  '>
            
           <ProjectsCards image1={elem.image1} image2={elem.image2}  />
           </div>
        })}
      </div>


<div className="bg-black h-[40vh]  w-full flex justify-between  " >

<div className="flex   pt-5 cursor-pointer  gap-5" >
 <div  >
  <h4 className="text-5xl hover:text-[#D3FD50] hover:border-[#D3FD50] text-white font-bold font-[Lausanne-300] rounded-full px-13 py-2 border-2 border-white ">FB</h4>
 </div>

  <div >
  <h4 className="text-5xl hover:text-[#D3FD50] hover:border-[#D3FD50] text-white font-bold font-[Lausanne-300] px-13 py-2 rounded-full p-5 border-2 border-white ">IG</h4>
 </div>

  <div>
  <h4 className="text-5xl hover:text-[#D3FD50] hover:border-[#D3FD50] text-white font-bold font-[Lausanne-300] px-13 py-2 rounded-full p-5 border-2 border-white ">IN</h4>
 </div>

  
<div >
  <h4 className="text-5xl hover:text-[#D3FD50] hover:border-[#D3FD50] text-white font-bold font-[Lausanne-300] px-13 py-2 rounded-full p-5 border-2 border-white ">IB</h4>
 </div>




</div>

<div className="pt-5 cursor-pointer">
  <h4 className="text-5xl hover:text-[#D3FD50] hover:border-[#D3FD50] text-white font-bold font-[Lausanne-300] px-13 py-2 rounded-full p-5 border-2 border-white ">CONTACT ME</h4>
</div>

</div>




    </div>
  );
};

export default Projects;
