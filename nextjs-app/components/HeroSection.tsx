"use client";
import { motion } from "motion/react";
import React from "react";

export default function HeroSection() {
  return (
    <section
      className="relative 
        flex 
        items-center 
        justify-center 
        align-middle
        min-h-[90vh]     
        md:min-h-screen    
        lg:min-h-[96vh] 
        w-full 
        bg-cover 
        bg-center"
      style={{
        backgroundImage:
          "url(https://jets.partners/wp-content/uploads/2025/08/v_g400_a_mkt_001wx.png)",
      }}>
      <div
        className="absolute inset-0 transition-all duration-300 "
        style={{
          background: "linear-gradient(52deg, #00040EF2 35%, #0048AE73 93%)",
          opacity: 0.9,
        }}
      />
      <div className="container mx-auto px-10 text-center relative z-10">
        <h1
          className="
            uppercase
            font-poppins
            font-light
            text-[60px] sm:text-[80px] md:text-[120px] 
            leading-[0.9]  
            tracking-[0.4px] 
            pb-[5px]        
            bg-clip-text
            text-transparent
          "
          style={{
            backgroundImage:
              "linear-gradient(140deg, #FFFFFF 20%, #064BA6 94%)",
          }}>
          Empty Legs
        </h1>
        <motion.p
          initial={{
            opacity: 0,
            y: 50,
            rotateX: 70,
            transformPerspective: 800,
          }}
          animate={{
            opacity: 1,
            y: 0,
            rotateX: 0,
          }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          className="text-[14px] sm:text-[16px] md:text-[20px] lg:text-[22px]  whitespace-normal sm:whitespace-nowrap text-gray-400 mt-10">
          Browse available empty leg flights and access private jet travel at
          discounted rates
        </motion.p>
      </div>
    </section>
  );
}
