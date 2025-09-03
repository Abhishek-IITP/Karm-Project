import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FacebookIcon, InstagramIcon } from "lucide-react";
import Image from "next/image";

export default function DigitalMarketing() {
  return (
    <div className="bg-[#122315] min-h-screen text-white font-sans">
      <Navbar />
      {/* Hero Section with image at right edge */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-10 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        {/* Left: Heading and Button */}
        <div className="flex-1 flex flex-col items-center md:items-start justify-center text-center md:text-left animate-fade-in-up">
          <h1 className="text-white text-4xl md:text-[4rem] font-sans leading-tight mb-8 md:mb-12" style={{ letterSpacing: '0.01em' }}>
            DIGITAL MARKETING <br /> STRATEGIES DRIVE
          </h1>
          <button className="mt-2 inline-flex items-center font-mono gap-4 rounded-full bg-[#F8F7F4] text-black px-8 py-4 md:px-10 md:py-6 font-medium shadow-md transition-all duration-300 hover:scale-105 text-lg md:text-xl">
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
        {/* Right: Illustration */}
        <div className="flex-1 flex items-center justify-center md:justify-end h-full">
          <Image
            src="/Teams/Soft skills-bro.svg"
            alt="Digital Marketing Illustration"
            className="w-full h-auto object-contain transition-all duration-300 hover:scale-[1.03]"
            width={520}
            height={420}
            priority
          />
        </div>
      </section>

      {/* Image with Green Label */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 relative mt-10">
        <div className="absolute hidden lg:block top-0 md:top-1 left-1/2 md:left-12 -translate-x-1/2 md:translate-x-0 flex items-center justify-center bg-[#5FFF66] text-black font-semibold text-lg p-4 md:p-6 rounded-md md:rounded-lg shadow-lg z-10 w-fit">
          <span className="font-bold text-center text-2xl" style={{ fontFamily: "cursive" }}>50+</span>
          <span className="text-xl md:text-2xl ml-2 font-stretch-semi-expanded">Experts</span>
        </div>
        <Image
          src="/Teams/About Image.svg"
          alt="Team About"
          className="rounded-md w-full h-auto object-cover transition-all duration-300 hover:scale-[1.02]"
          width={1000}
          height={850}
        />
      </section>

      {/* Who we are */}
      <section className="max-w-7xl mx-auto bg-[#122315] text-white py-20 px-6 md:px-12 flex flex-col md:flex-row items-center gap-16 justify-center relative">
        {/* Vertical "Digital Agency" - hidden on mobile */}
        <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center">
          <span
            className="text-gray-400 text-base tracking-wider"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', letterSpacing: '0.1em', fontFamily: 'GraphikRegular' }}
          >
            Digital Agency
          </span>
          <span className="w-px h-24 bg-gray-400 mt-6"></span>
        </div>

        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left p-2 md:p-0">
          <h2 className="text-[#5FFF66] text-4xl md:text-5xl font-sans mb-4 md:mb-6 tracking-wide">
            WHO WE ARE
          </h2>
          <p className="text-gray-400 text-sm md:text-md leading-relaxed mb-8 max-w-2xl">
            At Karm, we are a dedicated team of digital marketing professionals focused on helping your business grow and succeed online. We specialize in creating customized digital strategies that boost your online presence and connect you with your audience in meaningful ways. By combining creative ideas, smart solutions, and the latest technology, we work to improve your brand’s visibility and drive results that matter.
          </p>
        </div>

        <div className="flex-1 flex flex-col items-center md:items-end text-center md:text-right">
          <h3 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "cursive" }}>300+</h3>
          <p className="text-gray-400 text-sm mt-1">Successful Projects</p>
          <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 font-medium shadow-md transition-all duration-300 hover:scale-105">
            <span className="text-base md:text-lg font-mono p-1">Let’s Discuss</span>
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#82E646]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-black"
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
      </section>

      {/* We believe */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-20 bg-[#122315]">
        {/* Projects label and divider */}
        <div className="flex items-center mb-8">
          <span className="text-gray-400 text-lg font-[GraphikRegular] mr-4">Projects</span>
          <span className="h-px w-16 bg-gray-400 inline-block"></span>
        </div>
        {/* Large Heading */}
        <h2 className="text-white text-4xl md:text-[5.5rem] font-sans leading-tight md:leading-snug mb-8 md:mb-16" style={{ letterSpacing: '0.01em' }}>
          WE BELIEVE IN THE <br className="hidden md:block" /> POWER OF STRONG
        </h2>
        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="bg-[#17291A] border-2 border-[#323c34] rounded-xl p-8 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <h3 className="text-white text-2xl font-[GraphikRegular] mb-4">Quality</h3>
            <p className="text-gray-300 text-base font-[GraphikRegular]">Our expertise spans across a variety of industries, including Healthcare and Fintech. By turning market insights into effective strategies.</p>
          </div>
          {/* Card 2 */}
          <div className="border-2 border-[#323c34] rounded-xl p-8 bg-[#17291A] transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <h3 className="text-white text-2xl font-[GraphikRegular] mb-4">Grow Revenue</h3>
            <p className="text-gray-300 text-base font-[GraphikRegular]">We create solutions that not only protect your business but also help grow your revenue. That drives success</p>
          </div>
          {/* Card 3 */}
          <div className="border-2 border-[#323c34] rounded-xl p-8 bg-[#17291A] transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <h3 className="text-white text-2xl font-[GraphikRegular] mb-4">Together</h3>
            <p className="text-gray-300 text-base font-[GraphikRegular]">We believe that every client is unique, and we tailor our services to meet your individual needs. From boosting brand visibility to optimizing.</p>
          </div>
          {/* Card 4 */}
          <div className="border-2 border-[#323c34] rounded-xl p-8 bg-[#17291A] transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <h3 className="text-white text-2xl font-[GraphikRegular] mb-4">Ready to grow</h3>
            <p className="text-gray-300 text-base font-[GraphikRegular]">We’re committed to delivering results that make a real difference.</p>
          </div>
        </div>
      </section>

      {/* Expert Marketing Solutions */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row justify-center items-center gap-10">
        {/* Left Side: Heading, divider, paragraph, bullets, button */}
        <div className="flex-1 flex flex-col justify-center items-start text-left">
          <div className="flex items-center mb-4 md:mb-8">
            <span className="text-gray-400 text-sm md:text-lg font-sans mr-4">Why Choose us</span>
            <span className="h-px w-16 bg-gray-400 inline-block"></span>
          </div>
          <h2 className="text-white text-4xl md:text-6xl font-sans leading-tight mb-4 md:mb-8" style={{ letterSpacing: '0.01em' }}>
            Our expert<br />marketing Solutions
          </h2>
          <p className="text-gray-300 text-base md:text-lg font-sans mb-6 md:mb-8 max-w-2xl">
            Take your business to the next level with our tailored marketing strategies. Our team of experts crafts data-driven, innovative approaches designed to elevate your brand, increase visibility, and drive measurable results.
          </p>
          <ul className="mb-8 md:mb-10 w-full">
            <li className="flex items-center mb-3 text-gray-300 text-sm font-sans">
              <span className="w-6 h-6 flex items-center justify-center rounded-full bg-[#232A22] mr-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#82E646" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
              Marketing plans crafted to match your unique goals.
            </li>
            <li className="flex items-center mb-3 text-gray-300 text-sm font-sans">
              <span className="w-6 h-6 flex items-center justify-center rounded-full bg-[#232A22] mr-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#82E646" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
              Creative solutions that set your brand apart in a competitive market.
            </li>
            <li className="flex items-center mb-3 text-gray-300 text-sm font-sans">
              <span className="w-6 h-6 flex items-center justify-center rounded-full bg-[#232A22] mr-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#82E646" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
              Proven methods that deliver consistent, measurable results.
            </li>
          </ul>
          <button className="mt-2 inline-flex items-center gap-4 rounded-full bg-[#F8F7F4] text-black px-8 py-4 md:px-10 md:py-6 font-medium shadow-md transition-all duration-300 hover:scale-105 text-lg md:text-xl" style={{ fontFamily: 'monospace' }}>
            <span>Let’s Discuss</span>
            <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#82E646]">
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
        {/* Right Side: Card with nested card */}
        <div className="flex-1 flex justify-center relative items-center hidden lg:block px-10">
          <div className="bg-[#F8F7F4] rounded-[2.5rem] absolute lg:-top-72 lg:left-75 p-6 md:p-10 flex flex-col items-center w-full max-w-sm transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
            <div className="text-black text-[3rem] font-stretch-50%">90%</div>
            <div className="text-gray-700 text-xl font-sans mb-8">Extra Growth</div>
            <div className="bg-white rounded-2xl mt-4 md:mt-10 p-6 w-full flex flex-col items-center">
              <div className="text-black text-lg font-sans mb-2">Grow Revenue</div>
              <div className="text-gray-500 text-sm font-sans">We will grow your business</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col items-center md:items-start mb-12 w-full text-center md:text-left">
          <div className="mb-4">
            <span className="text-gray-400 text-lg font-[GraphikRegular] mr-4">Teams</span>
            <span className="h-px w-16 bg-gray-400 inline-block align-middle"></span>
          </div>
          <h2 className="text-white text-4xl md:text-[5.4rem] font-sans leading-tight" style={{ letterSpacing: '0.01em' }}>
            OUR TEAM <br /> OUR STRENGTH
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Card 1 */}
          <div className="bg-[#17291A] border-2 border-[#323c34] rounded-2xl overflow-hidden p-6 flex flex-col items-center transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <Image
              src="/Teams/Container (1).svg"
              alt="Corey Bolthman"
              className="rounded-xl mb-6 w-full h-auto object-cover"
              width={320}
              height={220}
            />
            <div className="w-full flex flex-col items-start mt-2">
              <div className="text-white text-lg font-[GraphikRegular] mb-1">Corey Bothman</div>
              <div className="text-gray-400 text-base font-[GraphikRegular] mb-4">Founder</div>
              <div className="flex space-x-4 text-gray-400 text-xl mt-2">
                <FacebookIcon className="hover:text-green-400 cursor-pointer transition-colors" />
                <InstagramIcon className="hover:text-green-400 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-[#17291A] border-2 border-[#323c34] rounded-2xl overflow-hidden p-6 flex flex-col items-center transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <Image
              src="/Teams/Container.svg"
              alt="Chance Woten"
              className="rounded-xl mb-6 w-full h-auto object-cover"
              width={320}
              height={220}
            />
            <div className="w-full flex flex-col items-start mt-2">
              <div className="text-white text-lg font-[GraphikRegular] mb-1">Chance Woten</div>
              <div className="text-gray-400 text-base font-[GraphikRegular] mb-4">Founder</div>
              <div className="flex space-x-4 text-gray-400 text-xl mt-2">
                <FacebookIcon className="hover:text-green-400 cursor-pointer transition-colors" />
                <InstagramIcon className="hover:text-green-400 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-[#17291A] border-2 border-[#323c34] rounded-2xl overflow-hidden p-6 flex flex-col items-center transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <Image
              src="/Teams/Team Image.svg"
              alt="Kierra Bator"
              className="rounded-xl mb-6 w-full h-auto object-cover"
              width={320}
              height={220}
            />
            <div className="w-full flex flex-col items-start mt-2">
              <div className="text-white text-lg font-[GraphikRegular] mb-1">Kierra Bator</div>
              <div className="text-gray-400 text-base font-[GraphikRegular] mb-4">Founder</div>
              <div className="flex space-x-4 text-gray-400 text-xl mt-2">
                <FacebookIcon className="hover:text-green-400 cursor-pointer transition-colors" />
                <InstagramIcon className="hover:text-green-400 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}