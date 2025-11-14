import { Services } from "@/constants/emptyLegsConsts";
import Image from "next/image";
import AnimatedTitle from "./AnimatedTitle";

export default function BeyondEmptyLegsSection() {
  return (
    <div className="py-20 px-4 bg-linear-to-b from-white to-blue-50">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <p className="gradient-text text-2xl tracking-wide mb-3">
          The full scope of what we do
        </p>
        <AnimatedTitle
          text={"BEYOND EMPTY LEGS"}
          className="text-5xl sm:text-4xl md:text-7xl font-light text-[#242c37] leading-tight mb-6"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-[90%] mx-auto">
        {Services.map((service, index) => (
          <div
            key={index}
            className="bg-[#C2D8EA2B] hover:bg-[#c2d8ea54] rounded-2xl shadow-md p-6 flex flex-col items-center border border-gray-200/60">
            <div className="relative w-full h-64 md:h-72 lg:h-80 mb-2 rounded-xl overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <h3 className="text-5xl text-gray-800 mb-2 text-center">
              {service.title}
            </h3>
            <p className="text-sm font-light text-gray-600 text-center mb-6 leading-relaxed">
              {service.description}
            </p>
            <button className="bg-[#123A63] text-white text-sm font-medium py-2 px-6 rounded-md transition-all hover:bg-[#0f2a4d]">
              Learn more
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
