"use client";
import React, { useState } from "react";
import { ArrowUpRight, Palette, Code, Video, Globe } from "lucide-react";
import Image from "next/image";

// Service data with added icons and image URLs for visual appeal
const services = [
  {
    title: "BRANDING AND IDENTITY",
    description: "Crafting unique brands that resonate and drive lasting connections with your audience.",
    icon: <Palette className="w-8 h-8 text-[#55F063] group-hover:text-[#F9F5EE] transition-colors duration-700" />,
    image: "/work/branding&identity.png",
  },
  {
    title: "WEB DEVELOPMENT",
    description: "Creating robust, scalable websites and web solutions for seamless digital experiences.",
    icon: <Code className="w-8 h-8 text-[#55F063] group-hover:text-[#F9F5EE] transition-colors duration-700" />,
    image: "/work/web_dev.png",
  },
  {
    title: "VIDEO EDITING",
    description: "Transforming raw footage into powerful stories that capture attention and drive engagement.",
    icon: <Video className="w-8 h-8 text-[#55F063] group-hover:text-[#F9F5EE] transition-colors duration-700" />,
    image: "/work/video_editing.png",
  },
  {
    title: "SOCIAL MEDIA MARKETING",
    description: "Building authentic brand communities that boost visibility and turn followers into loyal customers.",
    icon: <Globe className="w-8 h-8 text-[#55F063] group-hover:text-[#F9F5EE] transition-colors duration-700" />,
    image: "/work/social_media.png",
  },
];

export default function Services() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      className="bg-[#F9F5EE] py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative font-sans overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section with responsive layout */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 sm:mb-16">
          <div className="mb-8 md:mb-0">
            {/* Responsive font size and spacing */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#142617] mb-4 leading-tight tracking-tight">
              FULL-SERVICE
            </h2>
            <p className="text-base sm:text-lg text-gray-500 max-w-xl">
              We provide a collaborative and iterative process that is designed to meet the unique needs of every project and client, ensuring we craft the perfect digital solution.
            </p>
          </div>
          <button className="flex items-center gap-2 text-sm text-[#142617] group transition-transform hover:scale-105">
            <span className="font-semibold tracking-wide">LEARN MORE</span>
            <span className="border border-[#142617] rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 group-hover:bg-[#142617] group-hover:text-white">
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
            </span>
          </button>
        </div>

        {/* Services List - Dynamic and Interactive */}
        <div className="border-t border-gray-300 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className={`
                group py-12 px-6 border-b border-r border-gray-300 cursor-pointer
                transition-all duration-700 ease-in-out
                ${hoveredIdx === idx ? 'bg-[#142617] text-[#F9F5EE]' : 'bg-transparent text-[#142617]'}
                ${idx === 0 ? 'md:border-l lg:border-l-0' : ''}
                ${idx === 1 ? '' : ''}
                ${idx === 2 ? 'md:border-l' : ''}
                ${idx === services.length - 1 ? 'border-b md:border-r-0' : ''}
              `}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Service Header - Always visible */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-700">{service.title}</span>
                <span className="transition-transform duration-700 transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  {service.icon}
                </span>
              </div>

              {/* Description & Image - Animated on hover */}
              <div
                className={`overflow-hidden transition-all duration-700 ease-in-out flex flex-col`}
                style={{
                  maxHeight: hoveredIdx === idx ? '300px' : '0',
                  paddingTop: hoveredIdx === idx ? '1rem' : '0',
                }}
              >
                <p className="text-sm sm:text-base font-light mb-4 transition-opacity duration-300 delay-200"
                   style={{ opacity: hoveredIdx === idx ? 1 : 0 }}>
                  {service.description}
                </p>
                {/* The new image element */}
                <Image
                  src={service.image}
                  alt={service.title}
                  width={400}
                  height={200}
                  className="rounded-lg w-full h-[25vh] object-cover transition-opacity duration-500"
                  style={{ opacity: hoveredIdx === idx ? 1 : 0 }}
                  unoptimized
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}