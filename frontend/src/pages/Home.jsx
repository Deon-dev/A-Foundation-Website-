import React, { useEffect } from 'react'  

/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import Button from '../components/Button';
import Footer from '../components/Footer';
import SubFooter from '../components/SubFooter';
import plate from '../assets/plate.png'
import book from '../assets/book.png'
import rate from '../assets/rate.png'
import work from '../assets/work.png'
import Father from '../assets/Father and child.jpg'
import Fishermen from  '../assets/Fishermen.jpg'
import founder from '../assets/founder.jpg'

import "../assets/style.css"



function Home() {
    useEffect(() => {
        document.title = "Home | Inspired Foundation";
      }, []);

    return (
        <>
            <section className="hero-section h-screen bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: "url('/Hero.avif')"}}>
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className='hero-center w-250 flex flex-col gap-5 mt-15'>
                        <div className='headings mx-auto text-center font-bold '>
                            <h1 className='text-7xl'>Empowering Children, <br />Inspiring Futures</h1>
                        </div>
                        <div className='text-container w-150 mx-auto '>
                            <p className='text-center text-xl'>Join us in bringing hope and opportunity to children in need. Together, we can make a difference</p>
                        </div>
                        <div className='text-center flex justify-center'>
                            <Button value='Donate' />
                        </div>
                </motion.div>
            </section>

            <section className="h-[780px] bg-[#e2f3e6] flex items-center py-[50px] px-[100px]">
                <div className='h-[650px] flex flex-col justify-between'>
                    <div className="text-area w-5xl mx-auto">
                        <h3 className='text-gray-400 font-bold text-center mb-2'>Our Mission</h3>
                        <h2 className='text-6xl text-center font-semibold mt-5'>Bringing hope, transforming lives</h2>
                    </div>
                    <div className='flex justify-between h-120 items-center'>
                        <div className='w-[45%] h-full flex'>
                            <img src="/Father and Children.jpg" alt="A Father and his Children" className='w-full h-full object-cover rounded-3xl' />
                        </div>
                        <div className='w-[50%]'>
                            <div className="sec-2-text h-70 flex flex-col justify-between ">
                                <h2 className='text-5xl font-semibold'>Hope, Support, Inspiration</h2>
                                <p className='text-[#989898] text-lg'>
                                    The mission of Inspired Foundation is to bring hope and transform live through collective generosity. We are dedicated to providing essential resources, education, and opportunities for underprivileged communities. Through impactful programs and initiatives, we strive to create lasting change, ensuring that every act of kindness contributes to a brighter and more sustainable future
                                </p>

                                <Button value="Learn more" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className='sub-section-container h-[1440px] bg-cover bg-center bg-fixed' style={{backgroundImage: "url('Children.jpg')"}}>
                <div className='bd-grad h-full'>
                    <div className='sub-sec1 bg-[#045201] h-[680px] py-10'>
                        <div className="subsec1-container mx-auto h-full flex flex-col justify-between">
                            <div className='sub-sec-text text-white text-center w-4xl mx-auto'>
                                <h2 className='text-center text-5xl font-semibold mb-5'>Our Pillars of Impact</h2>
                                <p className='text-center text-lg'>The mission of Inspired Foundation is to bring hope and transform lives through collective generosity. We are dedicated to providing essential resources, education, healthcare, and opportunities for underprivileged communities. Through impactful programs and initiatives, we strive to create lasting change, ensuring that every act of kindness contributes to a brighter and more sustainable future.</p>
                            </div>

                            <div className='sub-sec1-card flex justify-around '>
                                <div className='card bg-[#d5a851]'>
                                    <img src={plate} alt=""/>
                                    <h3 className=''>Food & Nutrition</h3>
                                    <p>Fighting hunger by providing meals and essential food supplies. (SDG 2: Zero Hunger)</p>
                                </div>
                                <div className='card bg-[#b63336]'>
                                    <img src={book} alt=""/>
                                    <h3 className=''>Education & Vocational Training</h3>
                                    <p>Equipping children and youth with quality education and skills for self-sufficiency. (SDG 4: Quality Education)</p>
                                </div>
                                <div className='card bg-[#62a051]'>
                                    <img src={rate} alt=""/>
                                    <h3 className=''>Health & Well-being</h3>
                                    <p>Bridging healthcare gaps by offering medical aid, wellness programs, and support for vulnerable groups. (SDG 3: Good Health & Well-being)</p>
                                </div>
                                <div className='card bg-[#eba146]'>
                                    <img src={work} alt=""/>
                                    <h3 className=''>Community Development</h3>
                                    <p>Building sustainable communities through housing, infrastructure, and social support. (SDG 11: Sustainable Cities & Communities)</p>
                                </div>
                            </div>
                        </div>                       
                    </div>

                    <div className="sub-sec2 flex justify-center items-center h-[760px]">
                        <div className="subsec2-container">
                            <h1 className='text-6xl font-bold'>Together, We Can!</h1>
                            <p className='text-xl font-semibold'>Every life we touch is a step toward a better world. At Inspired Foundation, we believe that meaningful change begins with everyday people choosing to care, choosing to act, and choosing to give. No effort is too small, no kindness ever wasted. Whether it’s a meal, a smile, a word of encouragement, or a helping hand—each act of love brings us closer to the future we all hope for.Together, we can build communities of hope, restore dignity, and change lives for good. The work ahead is great, but so is our collective strength. Let’s keep going, let’s keep giving—together.</p>
                            <Button value="Donate"/>
                        </div>
                    </div>
                </div>
            </section>

            <section className='sub-section-container2 px-10 py-10 bg-[#f8fcfa]' >
                <div className='story-container mx-auto flex flex-col justify-between'>
                    <div className='text-content text-center mt-10 mx-auto'>
                        <h1 className='text-5xl font-semibold mb-10'>Stories of Hope</h1>
                        <p className='text-xl text-gray-400'>Real lives. Real impact. Stories that remind us that hope, when shared, can transform the world — one act of kindness at a time.</p>
                    </div>

                    <div className='story-image flex justify-evenly'>
                        <div className='story'>
                            <div className="image-con">
                                <img src={Father} alt="" className='h-full object-cover rounded-3xl' />
                            </div>
                            <p className='text-xl font-bold mb-5'>Christmas Joy 2024: A Celebration of Hope and Generosity</p>
                            <span className='text-gray-400'>Jan 6, 2025</span>
                        </div>
                        <div className='story'>
                            <div className="image-con">
                                <img src={Fishermen} alt="" className='h-full object-cover rounded-3xl' />
                            </div>
                            <p className='text-xl font-bold mb-5'>2024 Annual Report</p>
                            <span className='text-gray-400'>Nov 5, 2024</span>
                        </div>
                        <div className='story'>
                            <div className="image-con">
                                <img src={founder} alt="" className='h-full object-cover rounded-3xl' />
                            </div>
                            <p className='text-xl font-bold mb-5'>Meet the Visionary Behind Inspired Foundation: Maame Agyei</p>
                            <span className='text-gray-400'>Nov 5, 2024</span>
                        </div>
                    </div>
                </div>

                <div className='text-center'>
                    <div className='w-4xl mx-auto'>
                        <h1 className='text-5xl font-semibold mb-3'>Stay Connected. <br />Make an Impact</h1>
                        <p className='text-gray-400 mb-5'>Subscribe to our newsletter and be the first to hear about our projects, impact stories, and ways you can help create lasting change. Together, we can transform lives—one step at a time.</p>
                    </div>

                    <form action="" className='form-sub flex justify-center'>
                        <div className='form-input flex justify-between rounded-2xl'>
                            <input type="text" placeholder='Enter yor email'/>
                            <Button value="Subscribe" style={{backgroundColor: "#065103", padding: "8px 24px", borderRadius: "15px"}} />
                        </div>
                    </form>
                </div>
            </section>

            <SubFooter />

            <Footer />
        </>
    );
}

export default Home
