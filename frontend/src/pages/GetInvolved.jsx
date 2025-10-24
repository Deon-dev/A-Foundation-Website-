import React, { useEffect } from 'react'

/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import Button from '../components/Button'
import { FaCheckCircle } from "react-icons/fa";

import HappyGirl from '../assets/Happyy Girl.jpg'
import SubFooter from '../components/SubFooter';
import Footer from '../components/Footer';

const GetInvolved = () => {
    useEffect(() => {
        document.title = "Get Involved | Inspired Foundation";
      }, []);

  return (
    <>
        <section>
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center mt-30">
                <h1 className="text-7xl md:text-7xl font-bold mb-5">
                    Partner With Us
                </h1>
                <p className="text-lg mx-auto text-gray-400">
                    Inspired Foundation’s work is made possible by a community of caring individuals, families, and organizations <br /> who believe that every child deserves a chance to thrive. Join us in bringing hope, <br />support, and opportunity to children in need. Whether you can donate, volunteer, or advocate,<br /> your involvement is invaluable.
                </p>
            </motion.div>

            <div className='bg-[#08512a] text-white flex items-center justify-between p-8 mt-8 w-[85%] h-[450px] mx-auto rounded-3xl'>
                <div className='w-[40%]'>
                    <h1 className='text-4xl font-bold'>Give a Gift of Hope</h1>
                    <p className='my-5 text-lg'>Your financial support allows us to sustain and expand our programs. Every dollar makes a difference.</p>
                    <p><FaCheckCircle className="inline text-[#fe9a00] text-xl mx-1" /> One Time Donation</p>
                    <p><FaCheckCircle className="inline text-[#fe9a00] text-xl mx-1" /> Monthly Giving</p>
                    <p><FaCheckCircle className="inline text-[#fe9a00] text-xl mx-1" /> Sponsor a Child</p>
                    <Button value='Donate' style={{marginTop: '15px'}} />
                </div>

                <div className='h-[400px] w-[55%]'>
                    <img src={HappyGirl} alt="" className='h-full w-full object-cover rounded-3xl' />
                </div>
            </div>

            <div className="form-container bg-[#fffbf9] w-[85%] mx-auto rounded-3xl py-10">
                <div className="text-center mb-8">
                    <h1 className="text-5xl md:text-5xl font-semibold mb-5">
                        Volunteer With Us
                    </h1>
                    <p className="text-lg mx-auto text-gray-400">
                        Volunteers are the backbone of Inspired Foundation. Whether in-person or virtual, your time <br /> and skills can create life-changing experiences for children and families.
                    </p>
                </div>

                <form action="" className='w-[50%] mx-auto'>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-gray-700 mb-2">Name</label>
                        <input type="text" name="username" id="username" placeholder='deonthedeveloper' className="w-full px-4 py-2 border border-black-300 rounded-lg focus:outline-none focus:border-amber-400" />
                    </div>
                    <div className="mb-4 flex justify-between gap-5">
                        <div className='w-[50%]'>
                            <label htmlFor="name" className="block text-gray-700 mb-2">Phone</label>
                            <input type='tel' name="number" id="number" placeholder='+233 246 2437' className="w-full px-4 py-2 border border-black-300 rounded-md focus:outline-none focus:border-amber-500" />
                        </div>
                        <div className='w-[50%]'>
                            <label htmlFor="name" className="block text-gray-700 mb-2">Email</label>
                            <input type="email" name="email" id="email" placeholder='deonthedeveloper@gmail.com' className="w-full px-4 py-2 border border-black-300 rounded-md focus:outline-none focus:border-amber-500" />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="location" className="block text-gray-700 mb-2">Location</label>
                        <input type="text" name="location" id="location" placeholder='Accra, Ghana' className="w-full px-4 py-2 border border-black-300 rounded-md focus:outline-none  focus:border-amber-500" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                        <textarea name="" id="message" rows="5" placeholder='Type message here...' className="w-full px-4 py-2 border border-black-300 rounded-md resize-none focus:outline-none focus:border-amber-500"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-[#045201] text-white font-medium py-2 rounded-md hover:bg-amber-600 transition duration-300">Submit</button>
                </form>
            </div>
        </section>

        <SubFooter />

        <Footer />
    </>
  )
}

export default GetInvolved