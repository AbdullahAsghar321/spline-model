import React, { useState } from "react";
import { RiMenu5Fill } from "react-icons/ri";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    function togglemenu(){
        setIsOpen(!isOpen)

    }
  return (
    <header className="flex justify-between items-center py-4 px-4 lg:px-20">
      <h1 className="text-3xl md:text-4xl lg_text-5xl font-light m-0">
        Hodistic
      </h1>

      <nav className="hidden md:flex items-center gap-12">
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
        >
          Company
        </a>
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
        >
          Features
        </a>
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
        >
          Resources
        </a>
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
        >
          Contact
        </a>
      </nav>

      <button className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50">
        Sign In
      </button>

      {
        <button onClick={togglemenu} className="md:hidden text-3xl p-2 z-50">
          <RiMenu5Fill  />
        </button>
      }

      {/* {Mobile Menu Hidden By default} */}

      {isOpen && 
      <div className="fixed p-5 top-16 bottom-0 right-0 left-0 md:hidden z-40 bg-black bg-opacity-70 backdrop-blur-md">
        <nav className="flex flex-col gap-6">
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
          >
            Company
          </a>
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
          >
            Features
          </a>
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
          >
            Resources
          </a>
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
          >
            Contact
          </a>
        </nav>
      </div>}
    </header>
  );
};

export default Header;
