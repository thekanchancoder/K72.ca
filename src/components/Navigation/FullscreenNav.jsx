import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useContext, useRef } from "react";
import  {  NavbarContext } from "../../context/Navcontext";

const FullscreenNav = () => {

  const fullNavLinksRef=useRef(null)
const fullScreenRef=useRef(null)
 const [navOpen, setnavOpen]=useContext(NavbarContext)

  function gsapAnimation () {
    const tl = gsap.timeline();
 tl.to('.fullscreenNav', {
            display: 'block'
        })
    tl.to(".stairing", {
     delay:0.3,
      height: '100%',
      stagger: {
        amount: -0.3,
      },
    });

tl.to('.link',{
  opacity:1,
  rotateX:0,
   stagger: {
        amount: 0.3,
      },
})
tl.to('.Navlink',{
  opacity:1
})

  }

     function gsapAnimationReverse() {
        const tl = gsap.timeline()
        tl.to('.link', {
            opacity: 0,
            rotateX: 90,
            stagger: {
                amount: 0.1
            }
        })
        tl.to('.stairing', {
            height: 0,
            stagger: {
                amount: 0.1
            }
        })
        tl.to('.Navlink', {
            opacity: 0
        })
        tl.to('.fullscreenNav', {
            display: 'none',
        })
    }



 useGSAP(function () {
        if (navOpen) {

            gsapAnimation()
        } else {

            gsapAnimationReverse()

        }
    }, [navOpen])



  return (
    <div ref={fullScreenRef}
      id="fullscreenNav"
      className="fullscreenNav  z-50 text-white h-screen w-full hidden  overflow-hidden absolute "
    >
      <div  className="h-screen w-full fixed  ">
        <div  className="h-full w-full flex ">
          <div className="  stairing h-full w-1/5 bg-black "></div>
          <div className=" stairing h-full w-1/5 bg-black"></div>
          <div className=" stairing h-full w-1/5 bg-black"></div>
          <div className=" stairing h-full w-1/5 bg-black"></div>
          <div className=" stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>


      <div ref={fullNavLinksRef} className="relative">
        <div className=" Navlink flex justify-between w-full p-5 items-start">
          <div >
            <div className=" w-30">
              <svg
                className="h-full w-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 103 44"
              >
                <path
                  fill="white"
                  fillRule="evenodd"
                  d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                ></path>
              </svg>
            </div>
          </div>

          <div 
          onClick={()=>{
            setnavOpen(false)
          }}
         className="h-28 w-24  relative flex items-center  cursor-pointer justify-center">
            <div className="absolute h-32 w-1  bg-[#D3FD50] -rotate-45"></div>

            <div className="absolute h-32 w-1 bg-[#D3FD50]  rotate-45"></div>
          </div>
        </div>
        <div className="py-8 cursor-pointer">
          <div className="link origin-top border-t-2 relative   border-white">
            <h1 className="font-[Lausanne-500] text-[8vw] font-bold leading-[0.8] text-center">
              PROJETS
            </h1>
            <div className=" movelink absolute top-0 bg-[#D3FD50] text-black flex">
              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1553846718-892102912bd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI5fHx8ZW58MHx8fHx8"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1731693607699-5d2e4e02d9b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D"
                  alt=""
                />
              </div>

              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1553846718-892102912bd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI5fHx8ZW58MHx8fHx8"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1731693607699-5d2e4e02d9b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D"
                  alt=""
                />
              </div>
            </div>
          </div>


          <div className="link origin-top border-t-2 relative   border-white">
            <h1 className="font-[Lausanne-500] text-[8vw] font-bold leading-[0.8] text-center">
              AGENCE
            </h1>
            <div className=" movelink absolute top-0 bg-[#D3FD50] text-black flex">
              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT SAVOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1671718679073-50ae9743c570?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1773780413035-8891d3aee110?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyOHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>

              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1553846718-892102912bd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI5fHx8ZW58MHx8fHx8"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1731693607699-5d2e4e02d9b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D"
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="link origin-top border-t-2 relative   border-white">
            <h1 className="font-[Lausanne-500] text-[8vw] font-bold leading-[0.8] text-center">
              CONTACT
            </h1>
            <div className=" movelink absolute top-0 bg-[#D3FD50] text-black flex">
              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR INVOYER UN FEX
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1773802545353-a37a300323f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4Mnx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1746990381809-65f75d2a32e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5MXx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>

              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1553846718-892102912bd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI5fHx8ZW58MHx8fHx8"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1731693607699-5d2e4e02d9b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D"
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="link origin-top border-y-2 relative   border-white">
            <h1 className="font-[Lausanne-500] text-[8vw] font-bold leading-[0.8] text-center">
              BLOGUE
            </h1>
            <div className=" movelink absolute top-0 bg-[#D3FD50] text-black flex">
              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  LIRE LES ARTICLES
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1773257618850-4ea892c169fa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1761839258075-585182da7521?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1MHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>

              <div className=" moveX flex  items-center   ">
                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1553846718-892102912bd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI5fHx8ZW58MHx8fHx8"
                  alt=""
                />

                <h2 className="font-[Lausanne-500] whitespace-nowrap text-[8vw] font-bold leading-[0.8] text-center">
                  POUR TOUT VOIR
                </h2>
                <img
                  className=" w-64 shrink-0 object-center h-20 object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1731693607699-5d2e4e02d9b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullscreenNav;
