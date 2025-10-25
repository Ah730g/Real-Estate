import React, { useEffect, useState } from 'react';
import { assets, projectsData } from '../assets/assets';
import { motion } from 'framer-motion';

export default function Porjects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(4);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 640) setCardsToShow(projectsData.length);
      else setCardsToShow(1);
    };
    updateCardsToShow();

    window.addEventListener('reszie', updateCardsToShow);

    return () => {
      window.removeEventListener('resize', updateCardsToShow);
    };
  }, []);

  const HandleSlideToLeft = () => {
    setCurrentIndex((index) => (index + 1) % projectsData.length);
  };

  const HandleSlideToRight = () => {
    setCurrentIndex((index) =>
      index == 0 ? projectsData.length - 1 : index - 1
    );
  };

  return (
    <div
      className="container mx-auto px-10 md:px-20 lg:px-32 my-10"
      id="Projects"
      initial={{ opacity: 0, x: -200 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 2 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-2">
        Porjects{' '}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Completed
        </span>
      </h2>
      <p className="max-w-80 text-center text-gray-500 mx-auto mb-10">
        Crafting Spaces, Building Legacies-Explore Our Portfolio
      </p>

      {/* Slider Buttons */}
      <div className="flex justify-end mb-8">
        <button
          className="cursor-pointer p-3 bg-gray-400 mr-2 rounded"
          onClick={HandleSlideToRight}
        >
          <img src={assets.left_arrow} alt="" />
        </button>
        <button
          className="cursor-pointer p-3 bg-gray-400 mr-2 rounded"
          onClick={HandleSlideToLeft}
        >
          <img src={assets.right_arrow} alt="" />
        </button>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-8 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
        >
          {projectsData.map((t, i) => {
            return (
              <div key={i} className="w-full sm:w-1/4 shrink-0 relative">
                <img src={t.image} alt="" className="mb-12 h-auto w-full" />
                <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                  <div className="bg-white rounded w-3/4 p-2 shadow-md">
                    <p className="text-lg font-semibold">{t.title}</p>
                    <p className="text-sm text-gray-500">
                      {t.price} | {t.location}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
