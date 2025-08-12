/* eslint-disable no-unused-vars */
import video from "../assets/hero.mp4";
import hero from "../assets/hero.jpeg";
import logo from "../assets/logo.png";

import { motion } from "framer-motion";
export const HeroSection = () => {
  return (
    <section className="h-screen relative flex justify-center items-center">
        <div className="h-full w-full overflow-hidden">
            <video loop muted autoPlay playsInline poster={hero} src={video}  className="h-full w-full object-cover"  ></video>
        </div>
        
    {/* black overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-60% to to-black"></div>

    {/* logo and text */}
    <div className="absolute bottom-24 px-4">
        <motion.img 
        initial={{opacity:0,y:80}}
        animate={{opacity:1,y:0}}
        transition={{duration:0.8 , delay:0.2}}
        src={logo} alt="Restaurant logo" className="w-full"
         />
        <p className="text-neutral-200 text-lg  mt-8">Paris</p>
    </div>
    </section>
  );
};
