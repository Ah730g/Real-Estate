import React from 'react';
import NavBar from './NavBar';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center mb-5"
      style={{ backgroundImage: 'url(./header_img.png)' }}
      id="Header"
    >
      <NavBar />
      <motion.div
        className="text-white text-center px-6"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
      >
        <h1 className="text-5xl sm:text-6xl md:text-[86px] max-w-3xl">
          Explore homes that fit you dreams
        </h1>
        <div className="mt-16 space-x-6">
          <button className="px-8 py-2 border border-white rounded cursor-pointer hover:bg-white hover:text-black transition duration-300">
            Projects
          </button>
          <button className="px-8 py-2 bg-blue-600 rounded cursor-pointer hover:bg-blue-900 transition duration-300">
            Contact Us
          </button>
        </div>
      </motion.div>
    </div>
  );
}
