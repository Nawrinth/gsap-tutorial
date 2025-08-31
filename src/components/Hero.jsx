import { useGSAP } from '@gsap/react'
import gsap from "gsap"
import { ScrollTrigger, SplitText } from 'gsap/all'
import React from 'react'

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    useGSAP(()=>{
        const heroSplit = new SplitText('.title',{type:'chars, words' , })
        const paragraphSplit = new SplitText('.subtitle',{type:'lines' , })

        heroSplit.chars.forEach((char)=>char.classList.add('text-gradient'))

        gsap.from(heroSplit.chars ,{yPercent:100,duration:1.8,ease:"expo.out",stagger:0.06})
        gsap.from(paragraphSplit.lines,{yPercent:100,duration:1.8,opacity:0,ease:"expo.out",delay:1,stagger:0.06})
        gsap.timeline({
            scrollTrigger: {              // 👈 should be lowercase "scrollTrigger"
                trigger: "#hero",
                start: "top top",           // animation starts when #hero top hits viewport top
                end: "bottom top",          // ends when #hero bottom hits viewport top
                scrub: true                 // smooth scrubbing linked to scroll
            }
            })
            .to('.right-leaf', { y: 200 }, 0)   // both start at the same time (0)
            .to('.left-leaf', { y: -200 }, 0);
        },[])
  return (
    <>
        <section id='hero' className='noisy b'>
            <h1 className='title'>MOJITO</h1>

            <img src="/images/hero-left-leaf.png" alt="leaf" className='left-leaf'/>
            <img src="/images/hero-right-leaf.png" alt="leaf" className='right-leaf'/>

            <div className='body'>
                <div className='content'>
                    <div className='space-y-5 hidden md:block '>
                        <p>Cool. Crisp. Classic</p>
                        <p className='subtitle'>Sip the Spirit <br/> of Summer</p>
                    </div>
                    <div className='view-cocktails'>
                        <p className="subtitle">Every cocktail on our menu is a blend of premium ingredients, creative flair, and timeless recipes — designed to delight your senses. </p>
                        <a href="#cocktails">View Cocktails</a>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Hero