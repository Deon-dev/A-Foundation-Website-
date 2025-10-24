import React from 'react'
import Button from './Button'

function SubFooter() {
  return (
    <section className="sub-section-container3">
        <div className='b-foot relative overflow-hidden rounded-3xl'>
            <img src="Father and Children.jpg" alt="" className='w-full h-full object-cover ' />
            <div className='sub-text absolute inset-0 bg-opacity/60 flex flex-col items-center justify-center text-center text-white p-8'>
                <h1 className='text-5xl font-bold mb-6'>Make a Difference Today</h1>
                <p className='mb-6 leading-relaxed text-gray-200 font-semibold'>Your generosity empowers children to thrive. Every donation supports access to essential needs, education, and <br />opportunities that build brighter futures for underprivileged children. Join us in inspiring hope and creating lasting change.</p>
                <Button value="Donate" />
            </div>
        </div>
    </section>
  )
}

export default SubFooter