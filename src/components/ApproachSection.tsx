"use client";
import React, { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

// Our Approach steps
const approachSteps = [
  {
    number: "01",
    title: "DISCOVERY – MAPPING THE UNSEEN",
    description: "Before we build, we listen. By analyzing your brand, audience, and market trends, we uncover hidden opportunities that set you apart.",
  },
  {
    number: "02",
    title: "STRATEGY – THE PLAYBOOK FOR DISRUPTION",
    description: "No guesswork—just data-fueled tactics that turn clicks into conversions and brands into industry leaders.",
  },
  {
    number: "03",
    title: "DEVELOPMENT – DIGITAL ALCHEMY",
    description: "Beyond pixels and code, we engineer digital experiences that make brands unforgettable.",
  },
];

const ApproachSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px",
        threshold: 0.2,
      }
    );
    const ref = sectionRef.current;
    if (ref) {
      observer.observe(ref);
    }
    return () => {
      if (ref) {
        observer.unobserve(ref);
      }
    };
  }, []);

  // Card hover state for animated cards
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="bg-[#18251A] text-[#F6F3E7] min-h-screen py-24 px-4 sm:px-8 flex flex-col justify-center"
      style={{
        perspective: "1000px",
        fontFamily: "Graphik, Arial, sans-serif",
      }}
    >
      <style>{`
        .animated-card:hover .title-text {
          transform: translateY(-8px);
        }
        .animated-card:hover .arrow-icon {
          transform: translate(8px, -8px);
        }
      `}</style>
      <div
        className={`max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Left Side */}
        <div className="relative">
          <span className="inline-block px-4 py-2 border border-[#293826] rounded text-sm font-semibold mb-8 bg-transparent">
            Our Approach
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase leading-tight mb-6">
            Expertise In<br />Strategy, Design
          </h1>
          <p className="text-base sm:text-lg opacity-80 mb-12 max-w-lg">
            Our work process may vary depending on the specific project and client needs, but typically follows these basic steps. It is a collaborative and iterative process.
          </p>
          <a
            href="#"
            className="flex items-center gap-4 group w-fit rounded-full border border-[#F6F3E7] px-8 py-4 font-semibold tracking-wide transition-all duration-300 hover:bg-[#84D97C] hover:text-black hover:scale-105"
          >
            SCHEDULE A CALL
            <span className="flex items-center justify-center rounded-full border border-[#F6F3E7] w-10 h-10 group-hover:border-black transition-all duration-300">
              <ArrowRight className="w-5 h-5 group-hover:rotate-45 transition-all duration-300" />
            </span>
          </a>
        </div>

        {/* Right Side */}
        <div className="flex flex-col gap-8 md:gap-10">
          {approachSteps.map((step, index) => (
            <div
              key={index}
              className={`animated-card bg-[#1b2d21] rounded-2xl p-6 sm:p-8 relative overflow-hidden transform-gpu transition-all duration-500 ease-in-out hover:scale-105`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <h3 className="font-bold text-xl sm:text-2xl mb-2 relative z-10 transition-transform duration-500 title-text">{step.title}</h3>
              <p className="text-sm sm:text-base opacity-80 mb-2 max-w-sm relative z-10">{step.description}</p>
              <span
                className={`absolute bottom-0 right-0 text-[4rem] sm:text-[5rem] font-bold text-transparent select-none pointer-events-none transition-all duration-500 ${
                  isHovered ? "opacity-10" : "opacity-20"
                }`}
                style={{
                  WebkitTextStroke: "1px #F6F3E7",
                }}
              >
                {step.number}
              </span>
              <span
                className={`absolute top-0 left-0 w-full h-full bg-[#84D97C] rounded-2xl opacity-0 transition-opacity duration-700`}
                style={{
                  clipPath: `circle(30% at 70% 30%)`,
                  filter: `blur(80px)`,
                  opacity: isHovered ? '0.2' : '0',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
