import React, { useEffect } from 'react'

/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import Coolkids from '../assets/Cool kids.jpg'
import HappyKids from '../assets/Happy kids.jpg'
import Celebration from '../assets/Celebration.jpg'
import Footer from '../components/Footer'
import SubFooter from '../components/SubFooter'


const Projects = () => {
    useEffect(() => {
        document.title = "Projects | Inspired Foundation";
      }, []);

  return (
    <>
        <section className=' h-[750px]'>
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center mt-30">
                <h1 className="text-7xl md:text-7xl font-bold mb-5">
                    Our Projects
                </h1>
                <p className="text-lg mx-auto text-gray-400">
                    At Inspired Foundation, we believe in targeted support to address the unique needs of underprivileged <br />children. From education and healthcare to safe housing, our programs are designed to <br /> create lasting change and provide every child with the tools they need to thrive
                </p>
            </motion.div>

            <div className='story-image flex justify-evenly mt-8 w-[90%] mx-auto'>
                <div className='story'>
                    <div className="image-con">
                        <img src={Celebration} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>Christmas Joy 2024: A Celebration of Hope and Generosity</p>
                    <span className='text-gray-400'>Jan 6, 2025</span>
                </div>
                <div className='story'>
                    <div className="image-con">
                        <img src={HappyKids} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>2024 Annual Report</p>
                    <span className='text-gray-400'>Nov 5, 2024</span>
                </div>
                <div className='story'>
                    <div className="image-con">
                        <img src={Coolkids} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>Meet the Visionary Behind Inspired Foundation: Maame Agyei</p>
                    <span className='text-gray-400'>Nov 5, 2024</span>
                </div>
            </div>
        </section>

        <SubFooter />

        <Footer />
    
    </>
  )
}

export default Projects