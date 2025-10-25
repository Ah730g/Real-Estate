import React from 'react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

export default function Contact() {
  const [result, setResult] = React.useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult('Sending....');
    const formData = new FormData(event.target);

    formData.append('access_key', '6944fab0-a755-4275-b960-86da30caa613');

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      event.target.reset();
      toast.success('Form Has Been Submitted Successfully');
    } else {
      console.log('Error', data);
      toast.error(data.message);
    }
    setResult('');
  };

  return (
    <motion.div
      className="container mx-auto p-6 py-20 lg:px-32"
      id="Contact"
      initial={{ opacity: 0, x: -200 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl md:text-4xl text-center mb-2 font-bold">
        Contact{' '}
        <span className="underline underline-offset-4 font-light decoration-1">
          With Us
        </span>
      </h2>
      <p className="max-w-80 mx-auto text-gray-600 mb-10 text-center">
        Ready to Make a Move? Let's Build Your Future Together
      </p>
      <form className="max-w-3xl mx-auto mt-20r" onSubmit={onSubmit}>
        <div className="flex flex-wrap">
          <div className="w-full md:w-1/2">
            Your Name :
            <input
              type="text"
              placeholder="Your Name"
              name="Name"
              required
              className="w-full py-3 px-6 mt-2 border border-gray-400 rounded"
            />
          </div>
          <div className="w-full md:w-1/2 md:pl-3 mt-5 md:mt-0">
            Your Email :
            <input
              type="email"
              placeholder="Your Email"
              name="Email"
              required
              className="w-full py-3 px-6 mt-2 border border-gray-400 rounded"
            />
          </div>
        </div>
        <div className="mt-5">
          Message :
          <textarea
            name="Message"
            required
            placeholder="Message"
            className="py-3 px-6 mt-2 border border-gray-400 w-full resize-none h-48 rounded"
          ></textarea>
        </div>
        <button className="rounded bg-blue-500 text-white py-2 px-15 cursor-pointer transition duration-300 hover:bg-blue-700 mt-5 w-fit block mx-auto">
          {result ? result : 'Send Message'}
        </button>
      </form>
    </motion.div>
  );
}
