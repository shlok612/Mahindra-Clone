import React from 'react'
import Button from './Button'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const Hero=()=> {

  useGSAP(()=>{
    gsap.set('#bg-video', {
      clipPath: 'polygon(14% 0%, 72% 0%, 90% 100%,10% 100%)',
      borderRadius: "0% 0% 40% 10%",
    })
    gsap.from("#bg-video", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#bg-video",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  })
  
  return (
    <div id='hero' className='relative h-dvh w-screen overflow-x-hidden'>
      <video
          id='bg-video'
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/videos/herobg.mp4"
          autoPlay
          loop
          muted
          playsInline
      />
      <div>
        <h1 className='text-7xl absolute bottom-5 right-5 z-40 text-black-300 ' style={{ fontFamily: 'Macando', fontWeight: 700 }}>
          THAR
        </h1>

        <div className='absolute left-5 top-20 z-40 size-full'>
          <div className='mt-24 px-5 sm:px-10'>
            <h1 className='hero-heading' style={{fontFamily: 'Orbitron', color: '#c7c5c5ff' }}> mahindra</h1>
            <p style={{margin:'7px',fontFamily:'serif' ,fontSize:'1.7em',color: '#c7c5c5ff' }}>Experiece the best performance driven cars</p>

            <Button title="Explore Cars" id="explorecars" containerClass="big-yellow-300" 
            onClick={() => {
              const target = document.getElementById('cars');
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}>  </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
