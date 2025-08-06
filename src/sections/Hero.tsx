"use client"

import designExample1Image from "@/assets/images/design-example-1.png"
import designExample2Image from "@/assets/images/design-example-2.png"
import Pointer from "@/components/Pointer"
import Image from "next/image"
import { motion, useAnimate } from "framer-motion"
import { useEffect } from "react"
export default function Hero() {
    
    const [leftDesignScope, leftDesignAnimate] = useAnimate()
    const [leftPointerScope, leftPointerAnimate] = useAnimate()
    const [rightDesignScope, rightDesignAnimate] = useAnimate()
    const [rightPointerScope,rightPointerAnimate] = useAnimate()

    useEffect(()=>{
        leftDesignAnimate([
            [leftDesignScope.current,{opacity:1},{duration:0.5}],
            [leftDesignScope.current,{y:0,x:0},{duration:0.5}]
        ]);
        leftPointerAnimate([
            [leftPointerScope.current,{opacity:1},{duration:0.5}],
            [leftPointerScope.current,{y:0,x:-100},{duration:0.5}],
            [leftPointerScope.current,{x:0},{duration:0.5}]
        ]);
        rightDesignAnimate([
            [rightDesignScope.current,{opacity:1},{duration:0.5,delay:1.5}],
            [rightDesignScope.current,{x:0,y:0},{duration:0.5}]
        ]);
        rightPointerAnimate([
            [rightPointerScope.current,{opacity:1},{duration:0.5,delay:1.5}],
            [rightPointerScope.current,{x:175,y:0},{duration:0.5}],
            [rightPointerScope.current,{x:0},{duration:0.5}]
        ])

    },[])
    
    return <section className="py-24 overflow-x-clip">
      
      <div className="container relative ">
        <motion.div
        initial={{opacity:0,y:100,x:-100}}
        ref={leftDesignScope}
        drag
         className="absolute -left-32 top-16 hidden lg:block">
            <Image src={designExample1Image} alt="DESIGN 1 IMAGE" draggable='false'/>
        </motion.div>
        <motion.div
        initial={{opacity:0,x:-200,y:100}}
        ref={leftPointerScope}
        className="absolute left-56 top-96 hidden lg:block">
            <Pointer name="Andrea" color="" />
        </motion.div>
        <motion.div
        initial={{opacity:0,x:100,y:100}}
        ref={rightDesignScope} 
        drag
        className="absolute -right-64 -top-16 hidden lg:block">
            <Image src={designExample2Image} alt="Design 2 Image" draggable="false"/>
        </motion.div>
        <motion.div 
        initial={{opacity:0,x:275,y:100}}
        ref={rightPointerScope} className="absolute right-80 -top-4   hidden lg:block ">
            <Pointer name="Brian" color="red" />
        </motion.div>
        <div className="flex justify-center">
        <div className="inline-flex py-1 px-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full text-neutral-950 font-semibold"> &#10024; $7.5M seed round raised</div>
        </div>
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-medium text-center mt-6">Impactful design, created effortlessly</h1>
        <p className="text-center text-xl text-white/50 mt-8">
        Design tools, shouldn't slow you down. Layers combines powerful <br /> features
        with an intuitive interface that keeps you in your creative flow.
        </p>
        <form  className="flex flex-row items-center justify-center md:justify-between md:w-96 mx-auto border border-white/15 rounded-full py-2 md:px-3 mt-8">
        <input type="email"
        placeholder="Enter your email"
        className="bg-transparent  "
        />    
        <button type="submit" className="whitespace-nowrap border  h-12 rounded-full px-4 font-medium bg-lime-400 text-neutral-950 border-lime-400">Sign Up</button>
        </form>      
      </div>

    </section>
}
