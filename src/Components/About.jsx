import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.div
      className="p-14 md:px-20 lg:px-32 flex flex-col items-center container mx-auto"
      id="About"
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.5 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl md:text-4xl font-bold mb-2">
        About{' '}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Our Brand
        </span>
      </h2>
      <p className="text-gray-500 max-w-80 text-center mb-10">
        Passionate About Properties, Dedicated to You Vision
      </p>
      <div className="flex flex-col md:flex-row gap-10 w-full justify-center">
        <img
          src={assets.brand_img}
          alt=""
          className="md:w-1/2 max-w-lg w-full"
        />
        <div className="mt-10 flex flex-col md:items-start items-center text-center md:text-left">
          <div className="grid grid-cols-2 gap-10">
            <div>
              <p className="text-2xl font-semibold">10+</p>
              <p>Years of Excellence</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">10+</p>
              <p>Years of Excellence</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">10+</p>
              <p>Years of Excellence</p>
            </div>
            <div>
              <p className="text-2xl font-semibold">10+</p>
              <p>Years of Excellence</p>
            </div>
          </div>
          <p className="py-8 text-gray-500 max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa
            quibusdam adipisci iure facilis nihil accusamus neque ipsum
            architecto sequi molestiae, totam iusto placeat voluptatum qui vel
            ullam dignissimos quaerat! Quae
          </p>
          <button className="bg-blue-700 text-white py-3 px-8 cursor-pointer rounded">
            Learn More
          </button>
        </div>
      </div>
    </motion.div>
  );
}
