import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React, { useRef } from "react";
export const Agence = () => {

    gsap.registerPlugin(ScrollTrigger);
    const imageDivRef=useRef(null);
    const imageRef=useRef(null);

    const imageArray=[
        '../../public/Images/Carl_480x640.jpg',
        '../../public/Images/HugoJoseph_480x640.jpg',
        '../../public/Images/CAMILLE_480X640_2.jpg',
        '../../public/Images/ChantalG_480x640.jpg',
        '../../public/Images/Claire_480x640.jpg',
        '../../public/Images/joel_480X640_3.jpg',
        '../../public/Images/Lawrence_480x640.jpg',
        '../../public/Images/MAXIME_480X640_2.jpg',
        '../../public/Images/MEGGIE_480X640_2.jpg',
        '../../public/Images/MEL_480X640.jpg',
        '../../public/Images/Michele_480X640.jpg',
        '../../public/Images/MyleneS_480x640.jpg',
        '../../public/Images/Olivier_480x640.jpg',
        '../../public/Images/SophieA_480x640.jpg',
       
    ]

    useGSAP(function(){
        gsap.to(imageDivRef.current,{
          scrollTrigger:{
            trigger:imageDivRef.current,
            // markers:true,
            start:"top 22%",
            end:"top -140%",
            scrub:true,
            pin:true,
           onUpdate:(elem)=>{
             let imageIndex;
              if(elem.progress<1){
                 imageIndex=Math.floor(elem.progress*imageArray.length);
                 //console.log(imageIndex);
              }
              else{
                imageIndex=imageArray.length-1;
              }

              imageRef.current.src=imageArray[imageIndex];

             
           }
          }
        })

    })
    return (
        <div>
            <div className="section1">
                <div ref={imageDivRef} className="absolute overflow-hidden h-[20vw] w-[15vw] top-40 left-[30vw]">
                    <img ref={imageRef} className="h-full w-full object-cover rounded-3xl " src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="" />
                </div>
                <div className="relative font-[font1]">
                    <div className="mt-[55vh]">
                        <h1 className="text-[20vw] text-center uppercase leading-[17vw] text-black">Soixan7e <br />
                            Douze</h1>


                    </div>
                    <div className="pl-[40%] mt-20">
                        <p className="text-6xl text-black">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
                    </div>
                </div>
            </div>
            <div className="section2 h-screen">

            </div>
        </div>
    );
}