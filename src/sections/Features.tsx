"use client"

import Tag from "@/components/Tag";
import FeatureCard from "@/components/FeatureCard";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg"
import avatar2 from "@/assets/images/avatar-lula-meyers.jpg"
import avatar3 from "@/assets/images/avatar-florence-shaw.jpg"
import avatar4 from "@/assets/images/avatar-owen-garcia.jpg"
import Image from "next/image";
import Avatar from "@/components/Avatar";
import Key from "@/components/Key";
import { motion , useAnimationControls } from "framer-motion";


const features = [
    "Asset Library",
    "Code Preview",
    "Flow Mode",
    "Smart Sync",
    "Auto Layout",
    "Fast Search",
    "Smart Guides",
    
];



export default function Features() {

    const sparkleVariants = {
        initial: { rotate: 0 },
        hover: { rotate: 45 },
    };
    return <section className="py-24">
        <div className="container">
            <div className="flex  justify-center">
            <Tag>Features</Tag>
            </div>
            <h2 className="text-6xl font-medium text-center mt-6">Where power meets <span className="text-lime-400">simplicity</span></h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-8">
                <FeatureCard title="Real Time Collaboration" description="Work together seamlessly with conflict free editing" className="md:col-span-2 lg:col-span-1 group">
                <div className="aspect-video flex items-center justify-center">
                    <Avatar className="z-40">
                        <Image src={avatar1} alt="avatar1" className="rounded-full"/>
                    </Avatar>
                    <Avatar className="-ml-6 border border-indigo-500 z-30">
                        <Image src={avatar2} alt="avatar1"
                        className="rounded-full"/>
                    </Avatar>
                    <Avatar className="-ml-6 border border-amber-500 z-20">
                        <Image src={avatar3} alt="avatar1"
                        className="rounded-full "/>
                    </Avatar>
                    <Avatar className="-ml-6 border-transparent group-hover:border-green-500 transition">
                        <div className="size-full bg-neutral-700 rounded-full items-center justify-center inline-flex gap-1 relative ">
                            <Image src={avatar4} alt="avatar4" className="absolute size-full rounded-full opacity-0 group-hover:opacity-100 transition"></Image>
                           {Array.from({length:3}).map((_,i)=>(
                            <span className="size-1.5 rounded-full bg-white inline-flex" key={i}></span>
                           ))}
                        </div>
                    </Avatar>
                </div>
                </FeatureCard>
                <FeatureCard title="Interactive Prototyping" description="Engage your clients with prototypes that react to user actions " className="md:col-span-2 lg:col-span-1 group">
                    <div className="aspect-video flex items-center justify-center">
                        <p className="text-4xl font-extrabold text-white/20 group-hover:text-white/10 transition duration-500 text-center">We've achieved <span className="relative bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            <span className="px-7 md:px-0 lg:px-0">incredible</span>
                            <video src="/assets/gif-incredible.mp4" autoPlay loop muted playsInline className="absolute bottom-full left-1/2 -translate-x-1/2 rounded-2xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition duration-500"/>
                            </span>
                             growth this year</p>
                    </div>
                </FeatureCard>
                <FeatureCard title="Keyboard Quick Actions" description="Powefull comands to help you create designs more quickly" className="md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto group">
                    <div className="aspect-video flex items-center justify-center gap-4">
                        <Key className="w-28 outline outline-2 outline-offset-4 outline-transparent group-hover:outline-lime-400 group-hover:translate-y-1 transition-all duration-500">Shift</Key>
                        <Key className=" outline outline-2 outline-offset-4 outline-transparent group-hover:outline-lime-400 transition-all duration-500 group-hover:translate-y-1 delay-150">alt</Key>
                        <Key className="outline outline-2 outline-offset-4 outline-transparent transition-all duration-500 group-hover:outline-lime-400 group-hover:translate-y-1 delay-300">C</Key>
                    </div>
                </FeatureCard>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
                {features.map(feature=>(
                    <motion.div
                    
                    whileHover={{scale:1.05}}
                    key={feature} className="bg-neutral-900 border border-white-10 inline-flex px-3 py-1.5 rounded-2xl gap-3 items-center text-xl group">
                        <span 
                      
                        className="bg-lime-500 text-neutral-900 rounded-full size-5 inline-flex items-center justify-center group-hover:rotate-45 transition duration-500">
                            &#10038;</span>
                        <span>{feature}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
}
