import React from 'react'
import Coolkids from '../assets/Cool kids.jpg'
import HappyKids from '../assets/Happy kids.jpg'
import Celebration from '../assets/Celebration.jpg'
import Father from '../assets/Father and child.jpg'
import Fishermen from  '../assets/Fishermen.jpg'
import founder from '../assets/founder.jpg'
import Footer from '../components/Footer'
import SubFooter from '../components/SubFooter'

const News = () => {
  return (
    <>
        <section>
            <div className="text-center mt-30">
                <h1 className="text-7xl md:text-7xl font-bold mb-5">
                    Latest News & Stories
                </h1>
                <p className="text-lg mx-auto text-gray-400">
                    Discover the latest stories, updates, and insights from Inspired Foundation. <br /> From project milestones to heartwarming success stories, we bring you <br /> closer to the impact your support makes possible and the issues shaping <br /> our mission to help children thrive.
                </p>
            </div>

            <div className='story-image flex flex-wrap justify-between mt-8 w-[80%] mx-auto'>
                <div className='blog'>
                    <div className="image">
                        <img src={Celebration} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>Christmas Joy 2024: A Celebration of Hope and Generosity</p>
                    <span className='text-gray-400'>Jan 6, 2025</span>
                </div>
                <div className='blog'>
                    <div className="image">
                        <img src={HappyKids} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>2024 Annual Report</p>
                    <span className='text-gray-400'>Nov 5, 2024</span>
                </div>
                <div className='blog'>
                    <div className="image">
                        <img src={Coolkids} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>Meet the Visionary Behind Inspired Foundation: Maame Agyei</p>
                    <span className='text-gray-400'>Nov 5, 2024</span>
                </div>
                 <div className='blog'>
                    <div className="image">
                        <img src={Father} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>Christmas Joy 2024: A Celebration of Hope and Generosity</p>
                    <span className='text-gray-400'>Jan 6, 2025</span>
                </div>
                <div className='blog'>
                    <div className="image">
                        <img src={Fishermen} alt="" className='h-full object-cover rounded-3xl' />
                    </div>
                    <p className='text-xl font-bold mb-5'>2024 Annual Report</p>
                    <span className='text-gray-400'>Nov 5, 2024</span>
                </div>
                <div className='blog'>
                    <div className="image">
                        <img src={founder} alt="" className='h-full object-cover rounded-3xl' />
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

export default News