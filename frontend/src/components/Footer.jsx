import React from 'react'
import logo from '../assets/Inspired Logo Main.svg'
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className='bg-[#0d2012] text-gray-400 h-[300px] px-5'>
        <div className="footer-box h-[250px] p-10">
            <div className="footer-links">
                <img src={logo} alt="" />
                <p>Hope not deferred</p>
            </div>
            <div className="footer-contact">
                <h3>Contact</h3>
                <a href="#">+1 (540) 623-6699</a>
                <a href="#">Fredricksburg, VA 22406</a>
                <a href="#">hello@theinspiredgroup.org</a>
            </div>
            <div className="footer-links">
                <h3>Quick Access</h3>
                <Link to="" className="text-gray-400 mb-[10px] block">About us</Link>
                <Link className="text-gray-400 mb-[10px] block">Projects</Link>
                <Link className="text-gray-400 mb-[10px] block">Get Involved</Link>
                <Link className="text-gray-400 mb-[10px] block">Contact us</Link>
            </div>
            <div className="footer-icons flex space-x-6 text-3xl text-white">
                <a
                    href="https://instagram.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pink-600 transition"
                >
                    <FaInstagram />
                </a>

                <a
                    href="https://linkedin.com/in/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition"
                >
                    <FaLinkedin />
                </a>

                <a
                    href="https://wa.me/233XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-green-500 transition"
                >
                    <FaWhatsapp />
                </a>
            </div>
        </div>
        <hr />
        <p className='text-center'>© 2025 Inspired Foundation. All Rights Reserved.</p>
    </footer>
  )
}

export default Footer