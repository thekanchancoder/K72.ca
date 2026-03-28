import React from "react";
import Video from "./Video";

const Hometoptext = () => {
  return (
    <div className="font-[Lausanne1] text-center pt-5">

      <div className="text-[9.5vw] uppercase leading-[8.5vw] flex justify-center items-center">
        L'étincelle
      </div>

      <div className="text-[9.5vw] uppercase flex justify-center items-start leading-[8.5vw]">
        qui

        <div className="h-[7vw] w-[20vw] -mt-1 overflow-hidden rounded-full ">
          <Video />
        </div>

        génère
      </div>

      <div className="text-[9.5vw] uppercase leading-[8.5vw] flex justify-center items-center">
        la créativité
      </div>

    </div>
  );
};

export default Hometoptext;