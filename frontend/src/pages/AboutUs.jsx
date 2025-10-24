import React, { useEffect } from 'react'

/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import pic1 from '../assets/pic1.jpg'
import pic2 from '../assets/pic2.jpg'
import pic3 from '../assets/pic3.jpg'
import pic4 from '../assets/pic4.jpg'
import { BsSunFill, BsShieldFillCheck } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";
import { IoRocketSharp } from "react-icons/io5";

import Founder from '../assets/founder.jpg'
import Founder2 from '../assets/Founder2.jpg'
import "../assets/style.css" 

import SubFooter from '../components/SubFooter'
import Footer from '../components/Footer'

const AboutUs = () => {
    useEffect(() => {
    document.title = "About Us | Inspired Foundation";
  }, []);

  return (
    <>
        <section className=' h-[700px] flex items-end'>

            <div className='flex flex-col items-center gap-8 px-6 h-[600px]'>
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-center">
                    <h1 className="text-5xl md:text-7xl font-extrabold my-5">
                        Why We Care
                    </h1>
                    <p className="text-lg mx-auto text-gray-400">
                        A foundation built on love, hope, and the drive to make a difference.
                    </p>
                </motion.div>

                {/* Image Scroll Section */}
                <div className="relative overflow-hidden w-full h-[450px] flex items-center">
                    <div className="flex animate-scroll-left">
                        {/* first set of images */}
                        <img src={pic1} alt="Image 1" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />
                        <img src={pic2} alt="Image 2" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />
                        <img src={pic3} alt="Image 3" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />
                        <img src={pic4} alt="Image 4" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />

                        {/* duplicate set for seamless infinite scroll */}
                        <img src={pic1} alt="Image 1" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />
                        <img src={pic2} alt="Image 2" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />
                        <img src={pic3} alt="Image 3" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />
                        <img src={pic4} alt="Image 4" className="w-90 h-90 object-cover mx-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-500" />
                    </div>
                </div>
            </div>
        </section>

        <section className='py-6'>
            <div className="text-center my-5">
                <h1 className="text-5xl md:text-5xl font-semibold mb-5">
                    Letter from Our Founder
                </h1>
                <p className="text-lg mx-auto text-gray-400">
                    Sharing the heart, hope, and vision behind our mission.
                </p>
            </div>

            <div className='bio my-8 w-230 mx-auto rounded-3xl p-6 text-white bg-[#4ca336]'>
                <div className='flex justify-between'>
                    <h1 className='text-4xl font-bold'>From the Heart of <br /> Our Founder</h1>
                    <div className="profile-pic w-40 h-40 rounded-full overflow-hidden">
                        <img src={Founder} alt="Founder" className="w-full h-full object-cover" />
                    </div>
                </div>
                <p>Inspired Foundation began with a simple yet profound belief: every child deserves a chance to thrive.  What started as a heartfelt desire to bring dignity, hope, and opportunity to underprivileged children has grown into something far greater than I ever imagined — a movement of people, projects, and purpose, all driven by compassion and the will to make a difference.</p><br />
                <p>We didn’t begin with much, but we had heart. We had love. And we had a deep conviction that no child should be left behind because of circumstances they didn’t choose. That conviction became our mission — to create spaces where children feel seen, supported, and given the tools to dream again.</p><br />
                <p>Today, Inspired Foundation is more than an organisation. It’s a family of people who care — volunteers, donors, partners, and communities working hand in hand to build brighter futures for children across Ghana and beyond. Together, we’ve provided school supplies, food, medical support, shelter, and above all, a renewed sense of hope.</p><br />
                <p>But this is just the beginning.</p><br />
                <p>There are still so many lives to reach and stories to rewrite — and we are committed to showing up, one child, one home, one community at a time.</p><br />
                <p>Thank you for being part of this journey. Your support doesn’t just change lives — it restores dignity, builds futures, and inspires hope where it’s needed most.</p><br />
                <p>With gratitude,</p>
            </div>

            <div className="">
                <h1 className="text-5xl text-center md:text-5xl font-semibold my-5">
                    Our Values
                </h1>
                <div className="flex h-[350px] justify-between w-6xl gap-6 mx-auto py-5">
                    <div className='portion'>
                        <BsSunFill className='text-6xl text-[#1d7944] '/>
                        <h1 className='text-xl font-semibold my-4'>Hope</h1>
                        <p>We believe in the power of hope to spark change and inspire brighter tomorrows for those in need.</p>
                    </div>

                    <div className='portion'>
                        <FaHeart className='text-6xl text-[#1d7944] ' />
                        <h1 className='text-xl font-semibold my-4'>Compassion</h1>
                        <p>We lead with empathy and kindness, showing up for others with love and understanding.</p>
                    </div>

                    <div className='portion'>
                        <BsShieldFillCheck className='text-6xl text-[#1d7944] ' />
                        <h1 className='text-xl font-semibold my-4'>Integrity</h1>
                        <p>We remain honest, transparent, and accountable in all we do, staying true to our mission and values.</p>
                    </div>

                    <div className='portion'>
                        <IoRocketSharp className='text-6xl text-[#1d7944]' />
                        <h1 className='text-xl font-semibold my-4'>Empowerment</h1>
                        <p>We create opportunities that uplift lives, encourage growth, and help individuals reach their full potential.</p>
                    </div>
                </div>
            </div>
        </section>

        <div className="bg-[#f8fcfa] text-white h-[450px] flex justify-around items-center">
            <div className='missions bg-[#045201]'>
                <div>
                    <h1>Mission Statement</h1>
                    <p>To provide essential support to children in challenging circumstances, enabling them to lead healthier, more fulfilling lives and pursue their dreams.</p>
                </div>
            </div>
            <div className='missions bg-[#4ca336]'>
                <div>
                    <h1>Vission Statement</h1>
                    <p>A world where every child, regardless of background or hardship, has the resources, love, and guidance to realize their full potential.</p>
                </div>
            </div>
            <div className='missions bg-[#ee9605]'>
                <div>
                    <h1>Where you come in</h1>
                    <p>Your support helps create real change. Every action, big or small, brings us closer to a world where every child can thrive.</p>
                </div>
            </div>
        </div>

        <section className="about-founder p-10 bg-[#e2f3e6]">
            <div className="text-center my-10">
                <h1 className="text-4xl md:text-4xl font-bold mb-5">
                    Meet the Visionary
                </h1>
                <p className="text-lg mx-auto text-gray-400">
                    The heart behind the mission — inspiring hope, empowering <br /> change, and leading with compassion.
                </p>
            </div>

            <div className='self-founder flex justify-between w-[80%] h-[600px] mx-auto '>
                <div className='w-[45%]'>
                    <div className='founder-image'>
                        <img src={Founder2} alt="" className='w-full h-full object-cover rounded-3xl' />
                    </div>
                    <div className='text-center bg-[#cde8c1] rounded-xl'>
                        <h1 className='font-semibold text-xl'>Maame Agyei</h1>
                        <span>Founder</span>
                    </div>
                </div>

                <div className='founder-text w-[50%] p-7 text-lg'>
                    <p>
                    Maame Agyei is the visionary founder behind Inspired Foundation, a nonprofit organisation committed to creating lasting change in underserved communities. Originally from Ghana, her formative years with her grandmother instilled in her a deep sense of compassion and community service. After moving to the United States as a teenager, Maame pursued further education and was inspired to give back on a larger scale.</p><br />
                    <p>During the COVID-19 pandemic, she founded Inspired Foundation to support vulnerable groups through programs focused on hunger relief, quality education, healthcare, and empowerment—aligning with key Sustainable Development Goals (SDGs). Under her leadership, the organisation continues to expand its reach, with future plans including building schools and housing for those in need.</p><br />
                    <p>Maame’s dedication to service has earned widespread recognition, and she remains passionate about helping others thrive—one life at a time.</p>
                </div>
            </div>
        </section>

        <SubFooter />

        <Footer />
    </>
  )
}

export default AboutUs