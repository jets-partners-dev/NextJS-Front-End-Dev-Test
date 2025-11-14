import Image from "next/image";
import React from "react";
import FooterSocialLinks from "./FooterSocialLinks";
import { SITEMAP_LINKS } from "@/constants/navLinks";

export default function Footer() {
  return (
    <>
      <footer
        className="w-full py-24 px-14"
        style={{
          background: "linear-gradient(68deg, #000C29 18%, #233F68 100%)",
        }}>
        <div className="container mx-auto gap-y-12 gap-x-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-18 text-white">
          <div className="flex items-start">
            <Image
              src="https://jets.partners/wp-content/uploads/2025/08/Fichier-30-2.png"
              alt="Jets & Partners Logo"
              width={205}
              height={185}
              className="object-contain"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-md text-gray-400 leading-relaxed">
              Experience isn’t claimed -- it’s proven. At Jets & Partners, we’ve
              assembled a handpicked team of private aviation top performers who
              consistently rise above the rest. Their experience runs deep,
              their connections branch out, and their commitment to results is
              relentless.
            </p>
          </div>

          <div>
            <h2 className="text-2xl mb-4">Sitemap</h2>
            <ul className="text-md text-gray-400 space-y-2">
              {SITEMAP_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl mb-4">Office</h2>
            <p className="text-md text-gray-400">
              15442 Ventura Blvd, Sherman Oaks, CA 91403
            </p>
            <p className="text-md text-gray-400 mt-2">+1 973 932 8950</p>
            <p className="text-md text-gray-400">+1 407 528 1226</p>
            <p className="text-md text-gray-400 mt-2">HELLO@JETS.PARTNERS</p>
          </div>
        </div>
      </footer>
      <FooterSocialLinks />
    </>
  );
}
