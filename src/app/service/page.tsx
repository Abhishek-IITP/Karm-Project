"use client"
import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";
import Image from "next/image";

const servicesData = [
  {
    title: "Web Development",
    description: "Build an attractive, functional, and user-friendly Website.",
    btnText: "Get Started",
  },
  {
    title: "Web Development",
    description: "Build an attractive, functional, and user-friendly Website.",
    btnText: "Get Started",
  },
  {
    title: "Web Development",
    description: "Build an attractive, functional, and user-friendly Website.",
    btnText: "Get Started",
  },
  {
    title: "Web Development",
    description: "Build an attractive, functional, and user-friendly Website.",
    btnText: "Get Started",
  },
];

const stepsData = [
  {
    number: "1",
    title: "Discovery & Planning",
    description:
      "Maximize your website’s visibility and attract high-quality traffic with proven SEO strategies.",
    tags: [
      "Keyword research",
      "On-page optimization",
      "Backlink strategy",
      "Performance monitoring",
      "Technical SEO audits",
    ],
  },
  {
    number: "2",
    title: "Design & Prototyping",
    description:
      "Maximize your website’s visibility and attract high-quality traffic with proven SEO strategies.",
    tags: [
      "PPC campaign management",
      "Performance reporting",
      "Google ads strategy",
      "Budget optimization",
      "Ad copywriting",
    ],
  },
  {
    number: "3",
    title: "Development and Testing",
    description:
      "Maximize your website’s visibility and attract high-quality traffic with proven SEO strategies.",
    tags: [
      "Website performance monitoring",
      "Ongoing support & updates",
      "Web and responsive design",
      "CMS integration",
      "Ad copywriting",
    ],
  },
  {
    number: "4",
    title: "Launch & Support",
    description:
      "Maximize your website’s visibility and attract high-quality traffic with proven SEO strategies.",
    tags: [
      "Landing page optimization",
      "Heatmap Insights",
      "A/B testing",
      "User behavior analysis",
      "Funnel analysis",
    ],
  },
];



const Services = () => {
  // Animation state for timeline steps
  const [stepVisible, setStepVisible] = React.useState<boolean[]>(Array(stepsData.length).fill(false));

  React.useEffect(() => {
    const handleScroll = () => {
      stepsData.forEach((_, idx) => {
        const el = document.getElementById(`timeline-step-${idx}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 80) {
            setStepVisible((prev) => {
              if (prev[idx]) return prev;
              const arr = [...prev];
              arr[idx] = true;
              return arr;
            });
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Drag state for service card buttons
  const [dragX, setDragX] = React.useState<number[]>(Array(servicesData.length).fill(0));
  const [redirecting, setRedirecting] = React.useState<boolean[]>(Array(servicesData.length).fill(false));
  type DragRef = { startX: number; dragging: boolean; initialX: number };
  const dragRefs = React.useRef<DragRef[]>([]);

  // Drag logic
  const handleDragStart = (idx: number, e: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    dragRefs.current[idx] = {
      startX: clientX,
      dragging: true,
      initialX: dragX[idx],
    };
  };
  const handleDragMove = (idx: number, e: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) => {
    if (!dragRefs.current[idx]?.dragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const delta = clientX - dragRefs.current[idx].startX;
    const newX = Math.max(0, Math.min(180, dragRefs.current[idx].initialX + delta));
    setDragX((prev) => {
      const arr = [...prev];
      arr[idx] = newX;
      return arr;
    });
  };
  const handleDragEnd = (idx: number) => {
    if (dragRefs.current[idx]) dragRefs.current[idx].dragging = false;
    // If dragged far enough, redirect to /aboutus page
    if (dragX[idx] > 150) {
      setRedirecting((prev) => {
        const arr = [...prev];
        arr[idx] = true;
        return arr;
      });
      setDragX((prev) => {
        const arr = [...prev];
        arr[idx] = 180; // Keep button at right
        return arr;
      });
      setTimeout(() => {
        window.location.href = "/aboutus";
      }, 1200);
    }
    else {
      setDragX((prev) => {
        const arr = [...prev];
        arr[idx] = 0;
        return arr;
      });
    }
  };

  return (
    <div className="bg-[#122315] min-h-screen text-white font-sans">
      <Navbar />
      {/* Hero Section - Strategic Services */}
      <div>
        <section className="w-full max-w-7xl mx-auto min-h-[50vh] flex flex-col md:flex-row items-center justify-between px-6 md:px-12 lg:px-24 pt-24 pb-10 gap-10">
          <div className="flex-1 flex flex-col items-start justify-center">
            <h1 className="text-white text-[3rem] md:text-[5rem] font-sans leading-tight mb-6 md:mb-12" style={{ letterSpacing: '0.01em' }}>
              OUR STRATEGIC<br />SERVICES
            </h1>
            <button className="mt-2 inline-flex items-center gap-4 rounded-full bg-[#F8F7F4] text-black px-8 py-4 md:px-10 md:py-6 font-medium shadow-md hover:bg-gray-100 transition-all duration-300 text-base md:text-xl hover:scale-105" style={{ fontFamily: 'monospace' }}>
              <span>Let’s Discuss</span>
              <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#82E646] transition-all duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 md:h-6 md:w-6 text-black"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </button>
          </div>
          <div className="flex-1 w-full bg-[#17291A] flex justify-end items-center mt-8 md:mt-0">
            <Image src="/Customer relationship management-bro.svg" alt="Hero Illustration" width={650} height={450} className="w-full md:w-[650px] h-auto md:h-[450px] object-contain drop-shadow-2xl rounded-3xl bg-gradient-to-br from-[#5FFF66]/10 to-[#1a2a1f]/60 p-4 transition-all duration-300 hover:scale-[1.03]" priority unoptimized />
          </div>
        </section>
      </div>


      {/* Top services cards */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {servicesData.map(({ title, description, btnText }, idx) => (
          <div
            key={idx}
            className="border bg-[#17291A] border-[#3a4c3b] rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col justify-between min-h-[260px] sm:min-h-[300px] md:min-h-[340px] w-full shadow-lg text-left transition-all duration-300"
          >
            <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-sans leading-tight mb-3 sm:mb-4">{title}</h3>
            <p className="text-[#aaa9a9] text-xs sm:text-sm md:text-base font-sans mb-6 sm:mb-8">{description}</p>
            <div className="flex items-center w-full">
              <button
                className="group relative flex items-center p-1 rounded-full font-sans border border-gray-400 text-white text-base sm:text-lg overflow-hidden w-full h-12 sm:h-14 md:h-auto md:w-[400px]  select-none"
                style={{ transition: 'background 0.3s' }}
                onMouseDown={(e) => handleDragStart(idx, e)}
                onMouseMove={(e) => handleDragMove(idx, e)}
                onMouseUp={() => handleDragEnd(idx)}
                onMouseLeave={() => handleDragEnd(idx)}
                onTouchStart={(e) => handleDragStart(idx, e)}
                onTouchMove={(e) => handleDragMove(idx, e)}
                onTouchEnd={() => handleDragEnd(idx)}
                disabled={redirecting[idx]}
              >
                <span
                  className="absolute left-2 sm:left-3 top-10 lg:top-11.5 -translate-y-1/2 flex items-center justify-center md:top-14 size-8 sm:size-10 rounded-full bg-[#5FFF66] shadow-[0_0_24px_8px_#5FFF66]"
                  style={{ transform: `translateY(-50%) translateX(${dragX[idx]}px)`, transition: dragRefs.current[idx]?.dragging ? 'none' : 'transform 0.3s' }}
                >
                  <svg width="22" height="22" className="sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="#122315" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </span>
                <span className="pl-10 sm:pl-14 md:pl-20 pr-2 sm:pr-4 py-2 relative z-10 transition-colors duration-300 text-xs sm:text-base">{redirecting[idx] ? "Please wait..." : btnText}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-6 mt-24 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left - Title and Steps */}
        <div>
          <p className="text-sm text-[#A6F4C5] uppercase tracking-widest mb-2" style={{letterSpacing: '0.08em'}}>SERVICES</p>
          <h2 className="text-white font-bold text-[3.2rem] md:text-[4.2rem] leading-tight mb-10" style={{fontFamily: 'sans-serif', letterSpacing: '0.01em'}}>
            From strategy to<br />execution; we deliver.
          </h2>
          {/* Steps */}
          <ol className="space-y-16 max-w-xl">
            {stepsData.map(({ number, title, description, tags }, idx) => (
              <li
                key={number}
                id={`timeline-step-${idx}`}
                className={`relative pl-12 border-l-2 border-[#5FFF66] last:border-none transition-all duration-700 ease-out
                  ${stepVisible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ willChange: 'opacity, transform', minHeight: '140px' }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex items-center justify-center w-10 h-10 text-[2rem] font-bold text-[#5FFF66]"
                  style={{fontFamily: 'sans-serif'}}
                >
                  {number}
                </span>
                <h3 className="text-[1.5rem] md:text-[2rem] font-bold text-white mb-3" style={{fontFamily: 'sans-serif'}}>
                  {title}
                </h3>
                <p className="text-[1.32rem] text-white mb-5" style={{fontFamily: 'sans-serif', opacity: 0.95}}>{description}</p>
                <div className="flex flex-wrap gap-3 mb-4">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white text-[#757875] text-sm md:text-lg rounded-[0.55rem] p-2.5 font-medium shadow-sm"
                      style={{fontFamily: 'sans-serif', boxShadow: '0 2px 8px 0 rgba(90,255,102,0.08)'}}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="mt-2 text-[#5FFF66] font-medium text-base md:text-xl underline underline-offset-4 tracking-wide hover:text-[#A6F4C5] transition-all" style={{fontFamily: 'monospace', letterSpacing: '0.04em'}}>
                  LEARN MORE
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Right - Layered icon/design */}
        <div className="flex justify-center items-center">
          <svg
            className="w-full h-auto max-w-[400px] sm:w-48 sm:h-48 stroke-green-700"
            fill="none"
            strokeWidth="1.5"
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
          >
            {[...Array(4)].map((_, i) => {
              const offset = i * 4;
              return (
                <rect
                  key={i}
                  x={8 + offset}
                  y={20 + offset}
                  width="40"
                  height="12"
                  rx="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* Contact Us Section - Two Column Layout */}
      <div className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left - Illustration */}
        <div className="flex justify-center items-center">
          <Image src="/Social media-bro.svg" alt="Contact Illustration" width={480} height={420} className="w-full h-auto object-contain drop-shadow-2xl rounded-3xl bg-gradient-to-br from-[#1a2a1f]/60 to-[#5FFF66]/10 p-4 transition-all duration-300 hover:scale-[1.03]" priority unoptimized />
        </div>
        {/* Right - Contact Form - Glassmorphism Card */}
        <div className="relative flex justify-center items-center">
          <div className="w-full max-w-xl rounded-3xl bg-white/10 backdrop-blur-lg shadow-2xl border border-[#5FFF66]/30 p-8 md:p-10">
            <h3 className="text-white text-3xl md:text-4xl font-bold mb-4 md:mb-6 tracking-tight">Contact us</h3>
            <div className="text-[#A6F4C5] text-lg mb-6 md:mb-8 font-medium">
              Want to get in touch with our services? <br />
              <span className="text-white/80">Send us Email!</span>
            </div>
            <form
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label className="block mb-2 text-xs text-[#5FFF66] font-semibold">Name</label>
                <input
                  type="text"
                  placeholder="Type here.."
                  className="w-full rounded-xl bg-[#17291A]/80 px-4 py-3 text-white text-base placeholder-gray-400 border border-[#5FFF66]/30 focus:border-[#5FFF66] focus:ring-2 focus:ring-[#5FFF66]/40 transition-all outline-none"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-xs text-[#5FFF66] font-semibold">Email</label>
                <input
                  type="email"
                  placeholder="Type here.."
                  className="w-full rounded-xl bg-[#17291A]/80 px-4 py-3 text-white text-base placeholder-gray-400 border border-[#5FFF66]/30 focus:border-[#5FFF66] focus:ring-2 focus:ring-[#5FFF66]/40 transition-all outline-none"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-xs text-[#5FFF66] font-semibold">Phone</label>
                <input
                  type="tel"
                  placeholder="Type here.."
                  className="w-full rounded-xl bg-[#17291A]/80 px-4 py-3 text-white text-base placeholder-gray-400 border border-[#5FFF66]/30 focus:border-[#5FFF66] focus:ring-2 focus:ring-[#5FFF66]/40 transition-all outline-none"
                />
              </div>
              <div>
                <label className="block mb-2 text-xs text-[#5FFF66] font-semibold">Subject</label>
                <input
                  type="text"
                  placeholder="Type here.."
                  className="w-full rounded-xl bg-[#17291A]/80 px-4 py-3 text-white text-base placeholder-gray-400 border border-[#5FFF66]/30 focus:border-[#5FFF66] focus:ring-2 focus:ring-[#5FFF66]/40 transition-all outline-none"
                />
              </div>
              <div className="sm:col-span-2 mt-2">
                <label className="block mb-2 text-xs text-[#5FFF66] font-semibold">Email Address</label>
                <textarea
                  placeholder="Write Message..."
                  rows={5}
                  className="w-full rounded-xl bg-[#17291A]/80 px-4 py-4 text-white text-base placeholder-gray-400 border border-[#5FFF66]/30 focus:border-[#5FFF66] focus:ring-2 focus:ring-[#5FFF66]/40 transition-all outline-none"
                  required
                />
              </div>
              <div className="sm:col-span-2 flex justify-end mt-2">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#5FFF66] to-[#A6F4C5] px-6 py-2 md:px-8 md:py-3 rounded-full text-sm md:text-base font-bold text-[#122315] shadow-lg hover:scale-105 hover:from-[#A6F4C5] hover:to-[#5FFF66] transition-all duration-200"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Services;