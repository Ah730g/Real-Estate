import React from 'react';
import { assets, testimonialsData } from '../assets/assets';
import { img } from 'framer-motion/client';
import { motion } from 'framer-motion';

export default function Testimonials() {
  return (
    <motion.div
      className="container mx-auto px-10 lg:px-32 mt-10"
      id="Testimonials"
      initial={{ opacity: 0, x: 200 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-2">
        Customer{' '}
        <span className="font-light underline underline-offset-4 decoration-1">
          Testimonials
        </span>
      </h2>
      <p className="max-w-80 mx-auto text-gray-600 text-center mb-10">
        Real Stories From Those Who Found Home With Us
      </p>
      <div className="flex gap-8 justify-center flex-wrap">
        {testimonialsData.map((t, i) => {
          return (
            <div
              key={i}
              className="w-[360px] py-12 px-6 text-center shadow-lg border border-stone-500/30 rounded"
            >
              <img
                src={t.image}
                alt=""
                className="w-18 mx-auto mb-4 rounded-full"
              />
              <h3 className="font-medium text-xl">{t.name}</h3>
              <p className="text-gray-600 text-sm">{t.title}</p>
              <div className="flex gap-1 justify-center py-4 text-red-500">
                {Array.from({ length: t.rating }, (item, index) => {
                  return <img src={assets.star_icon} alt="" />;
                })}
              </div>
              <p className="text-gray-600">{t.text}</p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
