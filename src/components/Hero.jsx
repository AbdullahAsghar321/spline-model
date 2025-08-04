import { IoDiamondOutline } from "react-icons/io5";
import { FaExternalLinkAlt } from "react-icons/fa";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  return (
    <main className="relative flex flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)] overflow-hidden">
      {/* Left Content */}
      <div className="z-10 mt-[60%] md:mt-[40%] lg:mt-0 ml-[5%] max-w-full">
        {/* Badge */}
        <div className="relative w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full">
          <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-2 text-white text-sm sm:text-base font-medium">
            <IoDiamondOutline size={18} /> Introducing
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-wider mt-10 mb-6 leading-tight">
          Email For <br /> Developers
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-400 max-w-xl tracking-wide leading-relaxed">
          Build beautiful, functional emails with zero fuss. Designed with developers in mind—fully customizable, fast, and modern.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 items-center mt-8">
          <a
            href="#"
            className="flex items-center gap-2 border border-[#2a2a2a] py-2 px-5 rounded-full text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 hover:bg-[#1a1a1a]"
          >
            Documentation <FaExternalLinkAlt />
          </a>
          <a
            href="#"
            className="flex items-center gap-2 border border-[#2a2a2a] py-2 px-5 rounded-full text-sm sm:text-base font-semibold tracking-wide bg-gray-300 text-black hover:text-white hover:bg-[#1a1a1a] transition-all duration-300"
          >
            Get Started <FaExternalLinkAlt />
          </a>
        </div>
      </div>

      {/* Spline Scene */}
      <div className="absolute lg:static top-[-20%] lg:top-0 left-0 w-full lg:w-[60%] h-[400px] lg:h-auto">
        <Spline scene="https://prod.spline.design/Ri4Ri6Zl7-CQJgRY/scene.splinecode" />
      </div>
    </main>
  );
};

export default Hero;
