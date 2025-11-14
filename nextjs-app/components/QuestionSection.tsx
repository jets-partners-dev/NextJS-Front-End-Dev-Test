"use client";
import { QA } from "@/constants/emptyLegsConsts";
import React from "react";
import AnimatedTitle from "./AnimatedTitle";
import AnimatedParagraph from "./AnimatedParagraph";

export default function QuestionSection() {
  return (
    <div
      className="relative py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          'url("https://jets.partners/wp-content/uploads/2025/08/dfddh.jpg")',
      }}>
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{
          background: "linear-gradient(52deg, #00040EF2 35%, #0048AE73 93%)",
          opacity: 0.9,
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <AnimatedTitle
          text={"FREQUENTLY ASKED QUESTIONS"}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-light text-white text-center mb-8 sm:mb-10 md:mb-12 px-4 leading-tight"
        />

        <div className="space-y-4 sm:space-y-5 md:space-y-6">
          {QA.map((qa, index) => (
            <div key={index} className="px-2 sm:px-0">
              <AnimatedTitle
                text={qa.question}
                className="text-xl sm:text-2xl md:text-3xl font-medium text-[#5780B8] mt-4 sm:mt-5 md:mt-6 mb-2 leading-snug"
              />
              <AnimatedParagraph className="text-[#CBD5E3CC] text-sm sm:text-base md:text-md leading-relaxed">
                {qa.answer}
              </AnimatedParagraph>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
