import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center h-[72px] px-6 md:px-16 bg-white  fixed top-0 left-0 w-full z-50">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="Frame 2 1.svg"
          alt="Brand Logo"
          className="w-[60px] h-[60px] md:w-[72px] md:h-[72px]"
        />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 font-semibold text-gray-800 cursor-pointer">
        <li className="hover:text-blue-600 transition-colors">Home</li>
        <li className="hover:text-blue-600 transition-colors">About</li>
        <li className="hover:text-blue-600 transition-colors">Contact</li>
      </ul>

      {/* Mobile Menu Button */}
      <div
        className="md:hidden text-3xl cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <HiX /> : <HiMenu />}
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="absolute top-[72px] left-0 w-full bg-white flex flex-col items-center gap-4 py-6 font-semibold shadow-md md:hidden">
          {["Home", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
