"use client"

import Image from "next/image";
import logoImage from "@/assets/images/logo.svg";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import Button from "@/components/Button";
import { AnimatePresence,motion } from "framer-motion";


const navLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "FAQs", href: "#faqs" },
];

export default function Navbar() {

 const [isOpen , setIsOpen]= useState(false)

  return (
    <>
      <section className="py-4 lg:py-8 fixed w-full top-0 z-50">
        <div className="container">
          <div className="border border-white/15  rounded-[27px] md:rounded-full bg-neutral-950/70 backdrop-blur">
          <div className="grid grid-cols-2 lg:grid-cols-3  p-2 px-4 md:pr-2 items-center ">
            {/* Col-1 */}
            <div className="flex items-center">
              <Image src={logoImage} alt="Logo Image" className="h-9 md:h-auto w-auto" />
            </div>
            {/*Col-3*/}
            <div className="hidden lg:block">
                <nav className=" flex gap-6 font-medium ">
                    {navLinks.map(link => (
                        <a href={link.href} key={link.label}>
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
            {/* Col-2 */}
            <div className="flex justify-end items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24" 
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="feather feather-menu md:hidden"
                onClick={()=> setIsOpen(!isOpen)}
              >
                
                <line x1="3" y1="6" x2="21" y2="6" className={twMerge("origin-left transition",isOpen && "rotate-45 -translate-y-1")}></line>
                <line x1="3" y1="12" x2="21" y2="12" className={isOpen?"opacity-0":""}></line>
                <line x1="3" y1="18" x2="21" y2="18" className={twMerge("origin-left transition",isOpen && "-rotate-45 translate-y-1")}></line>
              </svg>
              <button  className="hidden md:block border  h-12 rounded-full px-5 font-medium">Login</button>
              <button className="hidden md:block whitespace-nowrap border  h-12 rounded-full px-4 font-medium bg-lime-400 text-neutral-950 border-lime-400">Sign Up</button>
            </div>
          </div>
          <AnimatePresence>
          {isOpen &&(

          
          <motion.div
          initial={{height:0,opacity:0,x:-18}}
          animate={{height:"auto",opacity:1.05,x:0}}
          exit={{height:0,opacity:0,x:-18}}
          transition={{duration:1}}
          className="overflow-hidden"
          >
            <div  className="flex flex-col items-center gap-4 py-4">
            {navLinks.map(link=>(
            <a href={link.href} key={link.label} className="">{link.label}</a>
          ))}
          <Button variant="secondary">Log In</Button>
          <Button variant="primary">Sign Up</Button>
          </div>
          </motion.div>
        )}
        </AnimatePresence>
          </div>
        </div>
      </section>
      <div className="pb-[86px] md:[96px]"></div>
    </>
  );
}
