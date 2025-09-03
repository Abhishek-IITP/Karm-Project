"use client"
import React, { useEffect, useRef, useState } from 'react';

export function WhatWeDo() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#F9F5EE] text-[#0e190f] py-16 sm:py-24 px-4 text-center border-b border-[#d6d3c7] font-sans transition-opacity duration-1000 ease-in-out"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      <style jsx>{`
        @keyframes fadeInSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInSlideUp {
          animation: fadeInSlideUp 0.8s ease-out forwards;
        }
        .button-hover-effect:hover {
          background-position: 100% 0%;
        }
        .button-hover-effect:hover .button-text {
          color: #e3d9c2;
        }
      `}</style>
      <h2
        className="text-4xl sm:text-6xl lg:text-[8rem] font-extrabold mb-4 sm:mb-8 tracking-tight leading-none w-full max-w-6xl mx-auto"
        style={{ letterSpacing: '-0.05em' }}
      >
        WHAT WE DO
      </h2>
      <p className="text-sm sm:text-base text-center max-w-2xl mx-auto mb-8 sm:mb-12 leading-snug font-normal">
        At Karm, we craft digital solutions to help businesses thrive. We specialize in web design, social media marketing, and video editing—creating websites, campaigns, and content that engage audiences and tell your brand’s story.
      </p>
      <a
        href="#about"
        className="inline-block px-8 py-4 bg-[#142617] text-[#F6F3E7] rounded-lg font-semibold shadow-lg relative overflow-hidden group button-hover-effect transition-all duration-700"
        style={{
          background: 'linear-gradient(90deg, #142617 0%, #1e3a23 100%)',
          backgroundSize: '200% 100%',
          backgroundPosition: '0% 0%',
        }}
      >
        <span className="relative z-10 button-text transition-all duration-700">
          About Us
        </span>
      </a>
    </section>
  );
}