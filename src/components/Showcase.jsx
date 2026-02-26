import { useGSAP } from "@gsap/react"
import { useMediaQuery } from "react-responsive"
import gsap from "gsap"


const Showcase = () => {
  const isTablet = useMediaQuery({query: '(max-width:1024px)'})

  useGSAP(()=> {
    if(!isTablet) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: '#showcase',
          start: 'top top',
          end:'bottom top',
          scrub: true,
          pin:true,

        }
      });
      timeline.to('.mask img', {
        transform:'scale(1.1)'
      }).to('content', {opacity:1.1, y:0, ease:'power.in'});
    }
  })
  return (
  <section id='showcase '>
    <div className="media ">
        <video src="/videos/game.mp4" loop muted autoPlay playsInline />
        <div className="mask">
            <img src="/mask-logo.svg"  />
        </div>
         </div>

         <div className="content">
          <div className="wrapper">
            <div className="lg-max-w-md">
              <h2> Rocket Chip</h2>
              <div className=" space-y-5 mt-7 pe-10">
                <p>
                  Introducing  { }
                  <span className="text-white">
                    M4, the next generation of apple silicon
                  </span>
                  <span>
                    .M4 powers
                  </span>
                </p>
                  <p className="">
                    It drivers Apple Intelligence on iPad Pro, so you can try it 
                  </p>
                  <p>
                    A brand-new display string engine delivers breathtaking product 
                  </p>
                  <p className="text-primary">Learn more about apple intelligince</p>
              </div>
            </div>
            <div className="max-w-3xl">
              <div className="space-y-2">
                <p>Up to</p>
                <h2>4X faster </h2>
             <p>pro rendering performace then M2 </p>
              </div>
              <div className="space-y-2">
                <p>Up to</p>
                <h2>1.5x faster </h2>
             <p>CPU performace  then M2 </p>
              </div>
            </div>
          </div>
         </div>
  </section>
  )
}


export default Showcase
