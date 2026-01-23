import React, { useEffect } from 'react'
import { useRef } from 'react'

const Hero = () => {
const videoref = useRef();

useEffect(() => {
  if(videoref.current) videoref.current.playbackRate =2;

}, []);


  return (
  <section id='hero'>
    <div>
        <h1> macbook pr0</h1>
        <img src="/title.png" alt="" />
        </div>
        <video ref={videoref} src="/videos/hero.mp4" autoPlay muted playsInline/>

        <button>Buy</button>

        <p>from $1599/mo to $356/day</p>
  </section>
  )
}

export default Hero
