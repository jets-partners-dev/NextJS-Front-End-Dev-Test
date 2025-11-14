"use client";
import { Practices } from "@/constants/emptyLegsConsts";
import React from "react";
import AnimatedTitle from "./AnimatedTitle";
import AnimatedParagraph from "./AnimatedParagraph";

export default function BookingBestPractices() {
  return (
    <div className="max-w-6xl mx-auto mt-10">
      <div className="text-start mb-16">
        <p className="gradient-text text-2xl tracking-wide mb-3">
          Make the best out of empty leg charter flights
        </p>
        <AnimatedTitle
          text={"BEST PRACTICES FOR\nBOOKING EMPTY LEGS"}
          className="text-5xl sm:text-4xl md:text-7xl font-light text-[#242c37] leading-tight mb-6"
        />

        <div className="flex justify-start w-full">
          <AnimatedParagraph className="text-[#5e6b7a] text-base leading-relaxed">
            Empty leg flights offer significant savings, but securing the right
            option requires strategy. These best practices will help you take
            full advantage of empty leg charter flights while ensuring a
            seamless private travel experience.
          </AnimatedParagraph>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {Practices.map((practice, index) => (
          <div key={index} className="px-10 mx-auto md:mx-0">
            <h3 className="text-6xl font-light text-[#2f63a6] mb-4">
              {practice.number}
            </h3>

            <h4 className="text-2xl  mb-3 text-[#242c37]">{practice.title}</h4>

            <p className="text-gray-600 text-sm leading-relaxed">
              {practice.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
