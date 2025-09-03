"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Start the animations after a small delay to ensure the component is mounted
    setTimeout(() => {
      setIsLoaded(true);
    }, 100);
  }, []);

  return (
    <section className="bg-[#122315] w-full min-h-screen py-10 relative flex flex-col items-center justify-start overflow-hidden font-sans">
      <style>{`
        /* Keyframe animation for the background glow */
        @keyframes subtleGlow {
          0% {
            background-size: 150% 150%;
            background-position: 50% 50%;
            opacity: 0.1;
          }
          50% {
            background-size: 170% 170%;
            background-position: 70% 30%;
            opacity: 0.15;
          }
          100% {
            background-size: 150% 150%;
            background-position: 50% 50%;
            opacity: 0.1;
          }
        }
      `}</style>
      
      {/* Dynamic Background Glow */}
      <div
        className="absolute inset-0 z-0 opacity-10"

      ></div>

      {/* Hero Illustration - Now with a dynamic animation */}
      <div
        className={`absolute w-full h-full bottom-0 left-1/2 -translate-x-1/2 z-0 flex justify-center items-end
          transition-all duration-1500 ease-out
          ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}
      >
        <Image
          src="/img1/heroBg.svg"
          alt="Hero Illustration"
          width={1200}
          height={600}
          className="w-full h-auto object-cover max-w-none transform scale-[1.2] sm:scale-100 lg:scale-[1.2]"
          draggable={false}
          priority
          unoptimized
        />
      </div>

      {/* Hero Content - Each element animates with a staggered delay */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center justify-center relative z-10">
        <h1
          className={`text-5xl md:text-7xl font-extrabold tracking-tight text-[#F6F3E7] uppercase leading-tight mt-10 md:mt-24
            transition-all duration-1000 ease-out transform
            ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ fontFamily: "GraphikBold, Graphik, Arial, sans-serif", transitionDelay: '0.2s' }}
        >
          MAKING MEDIA
        </h1>
        <h1
          className={`text-5xl md:text-7xl font-extrabold tracking-tight text-[#55F063] uppercase leading-tight
            transition-all duration-1000 ease-out transform
            ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ fontFamily: "GraphikBold, Graphik, Arial, sans-serif", transitionDelay: '0.4s' }}
        >
          ACCESSIBLE WITH
        </h1>
        <div
          className={`flex flex-col items-center mb-8
            transition-all duration-1000 ease-out transform
            ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ transitionDelay: '0.6s' }}
        >
          <span
            className="italic text-lg text-[#F6F3E7] block"
            style={{ fontFamily: "GraphikRegular, Graphik, Arial, sans-serif", fontStyle: "italic" }}
          >
            with
          </span>
          <span
            className="text-6xl md:text-7xl font-bold text-[#F6F3E7] block"
            style={{ fontFamily: "GraphikBold, Graphik, Arial, sans-serif" }}
          >
            karm
          </span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
