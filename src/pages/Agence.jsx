import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/all";
const Agence = () => {
  const imageUseref = useRef(null); //kisi element ko select krne ke liye
  const imageref = useRef(null);
  const imageArray = [
    "https://plus.unsplash.com/premium_photo-1661515449711-ace459054f78?w=500",
    "https://images.unsplash.com/photo-1707548138392-273099f74f20?w=500",
    "https://images.unsplash.com/photo-1695830209166-161b6297541d?w=500",
    "https://images.unsplash.com/photo-1718392372879-950be2bfe52c?w=500",
    "https://plus.unsplash.com/premium_photo-1679440415182-c362deb2fd40?w=500",
    "https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?w=500",
    "https://images.unsplash.com/photo-1770853800364-47542a73f22c?w=500",
    "https://images.unsplash.com/photo-1715408081134-9fbd996480f6?w=500",
    "https://plus.unsplash.com/premium_photo-1734603747220-407746fec2fd?w=500",
    "https://plus.unsplash.com/premium_photo-1689536143176-21de4ccc4913?w=500",
    "https://plus.unsplash.com/premium_photo-1707816501025-2eb27f10b427?w=500",
    "https://plus.unsplash.com/premium_photo-1661387914397-19042d7c67e2?w=500",
  ];

  gsap.registerPlugin(ScrollTrigger);
  useGSAP(function () {
    gsap.to(imageUseref.current, {
      scrollTrigger: {
        trigger: imageUseref.current,
        
        start: "top 25%",
        end: "top -150%",
        pin: true,
        scrub: true,
        onUpdate: (e) => {
          let imageIndex;
          if (e.progress < 1) {
            imageIndex = Math.floor(e.progress * imageArray.length);
          } else {
            imageIndex = imageArray.length - 1;
          }

          imageref.current.src = imageArray[imageIndex];
        },
      },
    });
  });
  return (
    <div>
      <div className="section1 py-1  bg-[#FFFFFF] text-black">
        <div
          ref={imageUseref}
          className="h-[20vw] rounded-3xl w-[15vw] overflow-hidden absolute top-30  left-[30vw]"
        >
          <img
            ref={imageref}
            className="h-full w-full object-cover"
            src="https://plus.unsplash.com/premium_photo-1706727288517-8b77b45ab647?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8"
            alt=""
          />
        </div>
        <div className=" relative font-[Lausanne-500] ">
          <div className="  mt-[23vw] ">
            <h1 className="text-[19vw] text-center font-bold  leading-[0.9] uppercase">
              Soixan7e <br /> Douze
            </h1>
          </div>
          <div className="pl-[40%] mt-20 ">
            <p className="text-5xl ">
              {" "}
              &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre
              curiosité nourrit notre créativité. On reste humbles et on dit non
              aux gros egos, même le vôtre. Une marque est vivante. Elle a des
              valeurs, une personnalité, une histoire. Si on oublie ça, on peut
              faire de bons chiffres à court terme, mais on la tue à long terme.
              C’est pour ça qu’on s’engage à donner de la perspective, pour
              bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>

      <div className="section2 h-screen   bg-[#FFFFFF] text-black ">
<div className="flex gap-5  relative">

  <div className="absolute left-[12vw] top-[12vw] font-[Lusanne-300]">
<h5 className="text-xl font-bold">Expertise</h5>
</div>

<div className="absolute left-[40vw] top-[12vw] font-[Lusanne-300]">
<h2 className="text-xl font-bold leading-7">
  Stratégie <br />
  Publicité <br />
  Branding <br />
  Design <br />
  Contenu
</h2>
</div>
</div>

<div className="w-full py-20 px-10  mt-[30vw]">
  <div className="flex flex-col md:flex-row ustify-evenly gap-13 font-[Lusanne-300]">
    
    <div className="md:w-1/3">
      <p className="text-xl font-bold leading-[1.2] pl-22 ">
        Nos projets_ naissent dans l’humilité, grandissent dans la curiosité
        et vivent grâce à la créativité sous toutes ses formes.
      </p>
    </div>

    <div className="md:w-1/3">
      <p className="text-xl font-bold leading-[1.2] ">
        Notre création_ bouillonne dans un environnement où le talent a le goût
        d’exploser. Où on se sent libre d’être la meilleure version de soi-même.
      </p>
    </div>

    <div className="md:w-1/3">
      <p className="text-xl font-bold leading-[1.2] pr-22 ">
        Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage
        participe à bâtir une agence dont on est fiers.
      </p>
    </div>

  </div>
</div>


      </div>
    </div>
  );
};

export default Agence;
