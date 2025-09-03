"use client"
import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React, { useState } from "react";
import Image from "next/image";

const workItems = [
  {
    tag: "WEBSITE",
    title: "Creative landing page",
    img: true,
  },
  {
    tag: "USER TESTING",
    title: "Creative landing page",
    img: true,
  },
  {
    tag: "BRANDING",
    title: "Creative Branding",
  },
  {
    tag: "DIGITAL MARKETING",
    title: "Why We Collect User’s Data",
  },
  {
    tag: "DEVELOPMENT",
    title: "Automation. Advanced Level",
  },
  {
    tag: "SEO",
    title: "How We Optimized Our SEO",
  },
];

const faqs = [
  "How is this different from hiring a marketing agency?",
  "Can I change plans later?",
  "How soon will I see results?",
  "What’s included in the subscription?",
  "Can I upgrade or change my plan?",
  "How do I get started?",
];

export default function App() {

  const testimonials = [
    {
      name: "Theresa Webb",
      role: "Real estate agent",
      img: "https://i.pravatar.cc/40?img=65",
      text:
        "Before subscribing to this service, our marketing was all over the place. We struggled with social media, our website traffic was low, and email campaigns barely got any response. Since joining, we've seen a 250% increase in organic traffic and our customer engagement has never been better.",
      highlight: "250% increase",
    },
    {
      name: "Jacob Jones",
      role: "Startup Founder",
      img: "https://i.pravatar.cc/40?img=12",
      text:
        "The team helped us scale our ad campaigns and reach new markets. Our ROI improved dramatically and we now have a steady stream of leads every month.",
      highlight: "ROI improved dramatically",
    },
    {
      name: "Leslie Alexander",
      role: "E-commerce Owner",
      img: "https://i.pravatar.cc/40?img=32",
      text:
        "We saw a huge boost in online sales after working with them. The strategies were clear and effective, and support was always available.",
      highlight: "huge boost in online sales",
    },
    {
      name: "Courtney Henry",
      role: "Marketing Manager",
      img: "https://i.pravatar.cc/40?img=24",
      text:
        "Their expertise in digital marketing is unmatched. Our brand visibility has grown and our campaigns are more targeted than ever.",
      highlight: "brand visibility has grown",
    },
    {
      name: "Wade Warren",
      role: "Small Business Owner",
      img: "https://i.pravatar.cc/40?img=18",
      text:
        "I was skeptical at first, but the results speak for themselves. My business is thriving and I recommend them to everyone.",
      highlight: "business is thriving",
    },
  ];

  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };
  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#122315] min-h-screen text-white font-sans">
      {/* Header */}
      <Navbar />
      {/* Work Section */}
      <section className="max-w-7xl mx-auto px-6 my-16 flex flex-col md:flex-row gap-10">
        <div className="flex flex-col flex-1 md:w-1/2 mt-8 pl-2 md:px-8">
          <h2 className="text-white font-md text-[2.75rem] md:text-[3rem] mb-7 leading-snug max-w-lg" style={{fontFamily: 'sans-serif', letterSpacing: '0.01em'}}>
            Some pieces of our work
          </h2>
          <p className="text-[#aeb0ae] text-[1rem] max-w-lg mb-8" style={{fontFamily: 'sans-serif', lineHeight: '1.7'}}>
            Risus commodo id odio turpis pharetra elementum. Pulvinar porta porta feugiat scelerisque in elit. Morbi rhoncus, tellus, eros consequat magna semper orci a tincidunt.
          </p>
          <button className="border border-[#5FFF66] w-max rounded-full px-7 py-4 text-[#5FFF66] text-[1rem] font-normal tracking-wide hover:bg-[#5FFF66] hover:text-[#122315] transition-all duration-200" style={{fontFamily: 'sans-serif', letterSpacing: '0.04em'}}>
            SHOW MORE
          </button>
        </div>

        {/* Grid Items */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-10">
          {workItems.map((item, i) => (
            <div
              key={i}
              className={`bg-[#17291A] rounded-2xl p-7 border border-white/30 flex flex-col gap-4 shadow-md transition-all duration-200 hover:scale-[1.03] ${item.img ? 'min-h-[370px]' : 'min-h-[200px]'}`}
            >
              <span className="bg-[#5FFF66] text-[#122315] text-xs px-3 py-1 rounded font-bold w-max mb-2 tracking-wide" style={{fontFamily: 'sans-serif', letterSpacing: '0.04em'}}>{item.tag}</span>
              {item.img && (
                <p className="bg-[#a78bfa] rounded-xl h-24 w-full mb-3"></p>
              )}
              <h3 className="font-bold text-[1.15rem] text-white mb-2" style={{fontFamily: 'sans-serif'}}>{item.title}</h3>
              <button className="flex items-center gap-2 text-[#5FFF66] text-[1rem] font-normal border border-[#5FFF66] rounded-full px-4 py-1 mt-auto hover:bg-[#5FFF66] hover:text-[#122315] transition-all duration-200 w-max" style={{fontFamily: 'sans-serif', letterSpacing: '0.04em'}}>
                Read more <span aria-hidden="true" className="text-lg">&#x25B6;</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Results Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center mb-18">
        <p className="uppercase text-md font-semibold text-gray-400 mb-2 tracking-widest" style={{fontFamily: 'sans-serif'}}>RESULTS</p>
        <h2 className="text-[3.9rem] font-sans font-semibold max-w-2xl mx-auto leading-tight mb-10" style={{ letterSpacing: '0.01em'}}>
          From vision to verified outcomes.
        </h2>

        {/* Changed from flex to responsive grid for better layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-left" style={{fontFamily: 'sans-serif'}}>
          <div className="border-b sm:border-r sm:border-b-0 border-[#294324] px-6 flex flex-col gap-5 justify-end pb-8 sm:pb-0 min-h-[200px]">
            <p className="text-gray-400 text-[1.35rem] mb-6 leading-snug" style={{fontFamily: 'sans-serif'}}>Total views on social media.</p>
            <p className="text-[4rem] font-extrabold leading-none" style={{fontFamily: 'sans-serif'}}>120M</p>
          </div>
          <div className="border-b sm:border-r sm:border-b-0 border-[#294324] px-6 flex flex-col gap-5 justify-end pb-8 sm:pb-0 min-h-[200px]">
            <p className="text-gray-400 text-[1.35rem] mb-6 leading-snug" style={{fontFamily: 'sans-serif'}}>Paid search campaigns launched.</p>
            <p className="text-[4rem] font-extrabold leading-none" style={{fontFamily: 'sans-serif'}}>&gt;1000</p>
          </div>
          <div className="border-b sm:border-r sm:border-b-0 border-[#294324] px-6 flex flex-col gap-5 justify-end pb-8 sm:pb-0 min-h-[200px]">
            <p className="text-gray-400 text-[1.35rem] mb-6 leading-snug" style={{fontFamily: 'sans-serif'}}>Budget spent on advertising.</p>
            <p className="text-[4rem] font-extrabold leading-none" style={{fontFamily: 'sans-serif'}}>$5M</p>
          </div>
          <div className="px-6 flex flex-col gap-5 justify-end min-h-[200px]">
            <p className="text-gray-400 text-[1.35rem] mb-6 leading-snug" style={{fontFamily: 'sans-serif'}}>GEOs covered in performance marketing.</p>
            <p className="text-[4rem] font-extrabold leading-none" style={{fontFamily: 'sans-serif'}}>$5M</p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="max-w-4xl mx-auto px-6 py-12 text-center relative mb-18">
        <h3 className="text-white font-semibold font-sans text-[3.24rem] mb-10">
          Success Stories from <br className="sm:hidden" /> Our Happy Clients
        </h3>

        <div className="mb-6 flex justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="size-9 fill-orange-400 mb-3"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
        </div>

        <p className="text-gray-300 font-semibold max-w-3xl text-[1.42rem] px-6 sm:px-12 md:px-28 mx-auto text-center mb-6">
          “{testimonials[testimonialIdx].text.replace(testimonials[testimonialIdx].highlight, '')}
          <span className="text-green-500 font-semibold">{testimonials[testimonialIdx].highlight}</span>
          {testimonials[testimonialIdx].text.endsWith('.') ? '' : '.'}”
        </p>

        <div className="inline-flex items-center bg-[#23321c] rounded-full px-5 py-2 text-white space-x-4 max-w-xs mx-auto">
          <Image
            src={testimonials[testimonialIdx].img}
            alt={testimonials[testimonialIdx].name}
            width={40}
            height={40}
            className="rounded-full w-10 h-10 object-cover"
            unoptimized
          />
          <div className="text-left">
            <p className="font-semibold text-sm">{testimonials[testimonialIdx].name}</p>
            <p className="text-xs text-gray-400">{testimonials[testimonialIdx].role}</p>
          </div>
        </div>

        {/* Dots for navigation */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, idx) => (
            <span
              key={idx}
              className={`w-3 h-3 rounded-full inline-block ${testimonialIdx === idx ? 'bg-green-400' : 'bg-gray-400/40'}`}
              style={{ transition: 'background 0.2s' }}
            />
          ))}
        </div>

        {/* Arrows */}
        <button
          aria-label="Previous testimonial"
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#f3f3f3] text-black rounded-full w-12 h-12 flex items-center justify-center shadow-md"
          onClick={handlePrevTestimonial}
        >
          <span className="text-2xl">&#8592;</span>
        </button>
        <button
          aria-label="Next testimonial"
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#f3f3f3] text-black rounded-full w-12 h-12 flex items-center justify-center shadow-md"
          onClick={handleNextTestimonial}
        >
          <span className="text-2xl">&#8594;</span>
        </button>
      </section>

      {/* FAQ Section */}
      {/* Changed flex-row to flex-col and added responsive classes */}
      <section className="max-w-7xl mx-auto px-6 lg:px-20 py-16 flex flex-col lg:flex-row gap-10 lg:gap-20 justify-center items-center">
        {/* Left side: top aligned, font-sans */}
<div className="flex flex-col items-start min-w-[30vw]  font-sans">

            <h3 className="font-extrabold text-[3rem] mb-4 text-center leading-tight max-w-lg  font-sans tracking-tight">

              Answers to Your Top Questions

            </h3>

            <p className="text-gray-400 text-[1.15rem] max-w-lg mb-2  font-sans" style={{lineHeight: '1.7'}}>

              Check out our frequently asked questions to learn more about our process, services, and what to expect.

            </p>

          </div>
        {/* Right side: FAQ accordion, font-sans, off-white card */}
        <div className="flex-1 w-full flex flex-col justify-start items-stretch">
          <div className="bg-[#fdf7f1] rounded-2xl p-8 text-black shadow-lg w-full font-sans">
            {faqs.map((q, i) => (
              <div key={i} className="border-b border-[#e5e5e5] last:border-0">
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full flex justify-between items-center py-6 text-left font-bold text-[1.35rem] font-sans"
                  aria-expanded={activeFAQ === i}
                >
                  <span>{q}</span>
                  <svg
                    className={`ml-2 transition-transform duration-200 ${activeFAQ === i ? 'rotate-180' : ''}`}
                    width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M7 10l5 5 5-5" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out`}
                  style={{
                    maxHeight: activeFAQ === i ? '500px' : '0',
                    opacity: activeFAQ === i ? 1 : 0,
                  }}
                >
                  <div className={`pb-6 text-gray-700 text-[1.05rem] pl-1 font-sans ${activeFAQ === i ? 'block' : 'hidden'}`}>
                    {/* Example Placeholder Answer */}
                    This is where the answer for &quot;{q}&quot; would be shown.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}