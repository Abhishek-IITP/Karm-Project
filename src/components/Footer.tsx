"use client";
import React, { useState } from "react";
import { FacebookIcon, Instagram, Linkedin, Twitter, ArrowRight, Rocket } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAnimating) return; // Prevent multiple clicks during animation

    setIsAnimating(true);
    setIsSubscribed(true);

    // In a real application, you would handle the form submission here (e.g., call an API)
    console.log("Subscribing with email:", email);
    
    // Simulate the rocket animation duration
    setTimeout(() => {
      setIsAnimating(false);
    }, 1500);

    // Hide the success message after 3 seconds
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail(""); // Clear the input field
    }, 3000);
  };

  return (


    <div
      className="bg-[#122315] text-[#F6F3E7] relative font-sans py-6 px-4"
    >
      <style>{`
        /* Animated line effect for links on hover */
        .link-underline {
          position: relative;
          text-decoration: none;
        }
        .link-underline::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -2px;
          left: 0;
          background-color: #1b2d21;
          visibility: hidden;
          transition: all 0.3s ease-in-out;
        }
        .link-underline:hover::after {
          visibility: visible;
          width: 100%;
        }

        /* Keyframes for the glowing text effect on button hover */
        @keyframes text-glow {
          0%, 100% { text-shadow: 0 0 5px rgba(246, 243, 231, 0.4); }
          50% { text-shadow: 0 0 10px rgba(246, 243, 231, 0.8); }
        }

        .subscribe-button:hover h4 {
          animation: text-glow 1.5s infinite;
        }

        /* Keyframes for rocket animation */
        @keyframes rocket-launch {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
      `}</style>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="bg-[#F6F3E7] text-[#142617] rounded-3xl p-8 sm:p-12 md:p-16 mb-16 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            {/* Left side: Subscribe and Socials */}
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4 uppercase leading-tight">
                GET IN TOUCH
              </h2>
              <p className="text-base sm:text-lg mb-8 opacity-80 max-w-md">
                Don't miss a beat! Join our community to receive the latest updates, special offers, and insights on branding and digital media.
              </p>
              
              {/* Email Subscription Form */}
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 mb-8 items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full sm:w-auto flex-1 px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#84D97C] bg-white text-gray-800 transition-all"
                  required
                />
                <button
                  type="submit"
                  className="subscribe-button flex-shrink-0 flex items-center gap-2 justify-center px-8 py-3 rounded-full bg-[#1b2d21] text-[#F6F3E7] font-semibold tracking-wide transition-all hover:bg-[#293826] overflow-hidden relative"
                >
                  <h4 className="z-10 transition-colors duration-300">SUBSCRIBE</h4>
                  <div className={`relative w-5 h-5`}>
                    <ArrowRight className={`absolute top-0 left-0 transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`} />
                    <Rocket className={`absolute top-0 left-0 transition-transform duration-500 ease-in-out ${isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`} />
                  </div>
                </button>
              </form>
              
              {/* Subscription success message */}
              {isSubscribed && (
                <p className="text-sm text-[#55F063] mt-2 transition-opacity duration-300">
                  Thanks for subscribing! You're all set.
                </p>
              )}

              {/* Social Media Icons with Hover Animations */}
              <div className="flex gap-4 mt-8 items-center">
                <a href="#" aria-label="Facebook" className="p-2 transition-transform hover:scale-125 duration-300">
                  <FacebookIcon className="w-6 h-6 hover:text-[#0a66c2] transition-colors" />
                </a>
                <a href="#" aria-label="Instagram" className="p-2 transition-transform hover:scale-125 duration-300">
                  <Instagram className="w-6 h-6 hover:text-[#E4405F] transition-colors" />
                </a>
                <a href="#" aria-label="Twitter" className="p-2 transition-transform hover:scale-125 duration-300">
                  <Twitter className="w-6 h-6 hover:text-[#1DA1F2] transition-colors" />
                </a>
                <a href="#" aria-label="LinkedIn" className="p-2 transition-transform hover:scale-125 duration-300">
                  <Linkedin className="w-6 h-6 hover:text-[#0077B5] transition-colors" />
                </a>
              </div>
            </div>

            {/* Right side: Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {/* Quick Links */}
              <div>
                <h4 className="font-bold mb-4 text-base sm:text-lg">QUICK LINKS</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="link-underline">HOME</a></li>
                  <li><a href="#" className="link-underline">OUR SERVICES</a></li>
                  <li><a href="#" className="link-underline">THE PROCESS</a></li>
                  <li><a href="#" className="link-underline">TESTIMONIALS</a></li>
                  <li><a href="#" className="link-underline">FAQs</a></li>
                </ul>
              </div>

              {/* Services */}
                <h4 className="font-bold mb-4 text-base sm:text-lg">SERVICES</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="link-underline">WEB DESIGN</a></li>
                  <li><a href="#" className="link-underline">BRANDING</a></li>
                  <li><a href="#" className="link-underline">SOCIAL MEDIA</a></li>
                  <li><a href="#" className="link-underline">VIDEO EDITING</a></li>
                </ul>
              </div>
              
              {/* Contact */}
              {/* <div>
                <h4 className="font-bold mb-4 text-base sm:text-lg">CONTACT</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="link-underline">EMAIL</a></li>
                  <li><a href="#" className="link-underline">PHONE</a></li>
                  <li><a href="#" className="link-underline">ADDRESS</a></li>
                </ul>
              </div> */}
            </div>
          </div>
        </div>

      </div>
    
  );
}

export default Footer;
