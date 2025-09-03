"use client";
import React, { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const HeroSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Start the animation on component mount
    setIsLoaded(true);
  }, []);

  return (
    <section className="bg-[#18251A] text-[#F6F3E7] min-h-screen py-20 px-4 sm:px-8 flex items-center overflow-hidden relative font-sans">
      <style>{`
        /* Custom keyframes for the text fade-in from the bottom */
        @keyframes fadeInSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Custom keyframes for the glow on the button border */
        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 0 5px #F6F3E7, 0 0 10px #F6F3E7;
          }
          50% {
            box-shadow: 0 0 10px #55F063, 0 0 20px #55F063;
          }
        }
      `}</style>
      
      {/* Background glow and animation */}
      <div className="absolute inset-0 z-0 opacity-20" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10">
        {/* Left Side: Animated Text Content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-5
              transition-all duration-1000 ease-out transform
              ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: '0.2s' }}
          >
            A fragmented online<br />
            presence is out. Your<br />
            brand deserves better.
          </h1>
          <p
            className={`text-base sm:text-lg mb-3 opacity-90
              transition-all duration-1000 ease-out transform
              ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: '0.4s' }}
          >
            The answer is Karm. See powerful digital experiences in action, today.
          </p>
          <ul
            className={`list-disc list-inside mb-8 space-y-1 text-base opacity-90 pl-5
              transition-all duration-1000 ease-out transform
              ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: '0.6s' }}
          >
            <li>A stunning, intuitive website that converts visitors.</li>
            <li>Strategic social media that builds community and drives results.</li>
            <li>Compelling video content that tells your story and captures attention.</li>
          </ul>
          <a
            href="#work"
            className="inline-flex items-center mt-2 px-6 py-3 border border-[#F6F3E7] rounded-full font-normal text-[#F6F3E7] text-base hover:text-[#18251A] hover:bg-[#F6F3E7] transition-all duration-300 relative overflow-hidden"
            style={{ animation: 'pulseGlow 2s infinite', transitionProperty: 'background-color, color, box-shadow' }}
          >
            Work With Us
            <span className="ml-2">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
        
        {/* Right Side: Animated Image */}
        <div
          className={`flex justify-center items-center py-8 md:py-0
            transition-all duration-1500 ease-out transform
            ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}
          style={{ transitionDelay: '0.8s' }}
        >
          <Image src="/Marketing-bro.svg" alt="Marketing Illustration" width={400} height={300} className="w-full max-w-md h-auto" priority unoptimized />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
