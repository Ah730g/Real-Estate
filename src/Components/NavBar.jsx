import React, { useEffect } from 'react';
import { assets } from '../assets/assets';
import { useState } from 'react';

export default function NavBar() {
  const [showCrossMenu, setShowCrossMenu] = useState(false);

  useEffect(() => {
    if (showCrossMenu) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';

    return () => {};
  }, [showCrossMenu]);
  return (
    <div className="absolute top-0 left-0 bg-transparent w-full">
      <div className="flex justify-between items-center px-10 py-4 lg:px-32 md:px-10 container mx-auto">
        <img src={assets.logo_dark} alt="" />
        <ul className="hidden md:flex gap-7 text-white">
          <a
            href="#Header"
            className="cursor-pointer hover:text-gray-500 transition duration-500"
          >
            Home
          </a>
          <a
            href="#About"
            className="cursor-pointer hover:text-gray-500 transition duration-500"
          >
            About
          </a>
          <a
            href="#Projects"
            className="cursor-pointer hover:text-gray-500 transition duration-500"
          >
            Projects
          </a>
          <a
            href="#Testimonials"
            className="cursor-pointer hover:text-gray-500 transition duration-500"
          >
            Testimonials
          </a>
        </ul>
        <button className="hidden md:block bg-white py-2 px-6 cursor-pointer rounded-full hover:bg-gray-400 transition duration-300">
          Sign up
        </button>
        <img
          src={assets.menu_icon}
          alt=""
          className="md:hidden cursor-pointer w-7"
          onClick={() => setShowCrossMenu(true)}
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden ${showCrossMenu ? 'fixed w-full' : 'w-0 h-0'} top-0 bottom-0 right-0 bg-white overflow-hidden transition-all`}
      >
        <div className="flex justify-end p-6">
          <img
            src={assets.cross_icon}
            alt=""
            className="w-7 cursor-pointer"
            onClick={() => setShowCrossMenu(false)}
          />
        </div>
        <ul className="flex flex-col mt-15 gap-7 text-center font-medium text-lg">
          <a href="#Home" onClick={() => setShowCrossMenu(false)}>
            Home
          </a>
          <a href="#About" onClick={() => setShowCrossMenu(false)}>
            About
          </a>
          <a href="#Porjects" onClick={() => setShowCrossMenu(false)}>
            Porjects
          </a>
          <a href="#Testimonials" onClick={() => setShowCrossMenu(false)}>
            Testimonials
          </a>
        </ul>
      </div>
    </div>
  );
}
