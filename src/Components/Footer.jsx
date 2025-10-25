import React from 'react';
import { assets } from '../assets/assets';

export default function Footer() {
  return (
    <div className="bg-gray-900 px-6 md:px-20 lg:px-32  pt-10">
      <div className="flex flex-col md:flex-row gap-4 md:gap-0 justify-between md:items-start w-full container mx-auto text-center md:text-start">
        <div className="md:w-1/3 w-full">
          <img src={assets.logo_dark} alt="" className="mx-auto md:mx-0" />
          <p className="text-gray-400 mt-4">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci
            nulla eligendi omnis placeat soluta ut. Possimus cumque quis ipsum
          </p>
        </div>
        <div className="md:w-1/5 w-full">
          <h3 className="text-white text-lg font-medium mb-4">Company</h3>
          <ul className="flex gap-2 flex-col text-gray-400">
            <a
              href="#Header"
              className="hover:text-white transition duration-300"
            >
              Home
            </a>
            <a
              href="#About"
              className="hover:text-white transition duration-300"
            >
              About us
            </a>
            <a
              href="#Contact"
              className="hover:text-white transition duration-300"
            >
              Contact us
            </a>
            <a href="" className="hover:text-white transition duration-300">
              Privacy policy
            </a>
          </ul>
        </div>
        <div className="md:w-1/3 w-full">
          <h3 className="text-white text-lg font-medium mb-4">
            Subscribe to our newsletter
          </h3>
          <p className="text-gray-400 md:max-w-80">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <div className="text-start mt-4 flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded py-2 px-2 text-gray-400 bg-gray-800 focus:outline-none"
            />
            <button className="bg-blue-600 text-white px-4 py-2 cursor-pointer transition duration-300 hover:bg-blue-800 rounded">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t py-5 text-center text-gray-400 border-gray-500">
        Designed By Ahmed Senan, Inspired By GreateStack
      </div>
    </div>
  );
}
