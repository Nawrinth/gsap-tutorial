import React from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP,ScrollTrigger,SplitText);



const Navbar = () => {
  return (
    <nav>
        <div>
            <a href="#home">Home</a>
        </div>
    </nav>
  )
}

export default Navbar