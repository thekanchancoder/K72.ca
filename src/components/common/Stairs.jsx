import React, { children } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Stairs = (props) => {
  const currentPath = useLocation().pathname;

  const stairParentRef = useRef(null);
  const pageRef = useRef(null);
  useGSAP(
    function () {
      const tl = gsap.timeline();   //Timeline = animations ko sequence me chalana

      tl.to(stairParentRef.current, {
        display: "block",
      });

      tl.from(".stair", {
        height: 0,

        stagger: {
          amount: -0.7,   //Negative stagger = reverse order
        },
      });
      tl.to(".stair", {
        y: "100%",
        stagger: {               // stagger =ek ke baad ek animation
          amount: -0.7,
        },
      });

      tl.to(stairParentRef.current, {
        display: "none",
      });

      tl.to(".stair", {
        y: "0%",
      });

      gsap.from(pageRef.current, {
        opacity: 0,
        delay: 1.5,
      });
    },
    [currentPath],
  );

  return (
    <div>
      <div ref={stairParentRef} className="h-screen w-full  fixed z-20 top-0">
        <div className="h-full w-full flex  ">
          <div className=" stair h-full w-1/5 bg-black"></div>
          <div className=" stair h-full w-1/5 bg-black"></div>
          <div className=" stair h-full w-1/5 bg-black"></div>
          <div className=" stair h-full w-1/5 bg-black"></div>
          <div className=" stair h-full w-1/5 bg-black"></div>
        </div>
      </div>

      <div ref={pageRef}>{props.children}</div>
    </div>
  );
};

export default Stairs;
