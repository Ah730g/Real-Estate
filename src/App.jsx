import React from 'react';
import Header from './Components/Header';
import About from './Components/About';
import Porjects from './Components/Porjects';
import Testimonials from './Components/Testimonials';
import Contact from './Components/Contact';
import { ToastContainer } from 'react-toastify';
import Footer from './Components/Footer';

export default function App() {
  return (
    <div className="">
      <ToastContainer />
      <Header />
      <About />
      <Porjects />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
