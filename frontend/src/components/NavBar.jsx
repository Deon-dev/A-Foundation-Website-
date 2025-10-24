import React from 'react'
import { NavLink, Link } from "react-router-dom";
import Button from './Button'
import logo from '../assets/Inspired Logo Main.svg';


function NavBar() {
    return (
        <>
            <div className='fixed top-0 w-full z-50 left-0 '>
                <header className='flex justify-between items-center mx-auto px-4 py-2 rounded-2xl w-4/5 bg-white mt-5'>
                    <div className="logo">
                        <img src={logo} alt="" className='w-28' />
                    </div>

                    <nav className='flex gap-3'>
                        <NavLink to="/"
                            className={({ isActive }) =>
                                isActive
                                ? "rounded-3xl text-center bg-amber-500 px-3 py-2 font-medium text-white"
                                : "rounded-3xl px-3 py-2 font-medium text-gray-400 hover:bg-gray-200"
                            }
                            >
                            Home
                        </NavLink>
                        <NavLink to="/about-us"
                            className={({ isActive }) =>
                                isActive
                                ? "rounded-3xl text-center bg-amber-500 px-3 py-2 font-medium text-white"
                                : "rounded-3xl px-3 py-2 font-medium text-gray-400 hover:bg-gray-200"
                            }
                            >
                            About Us
                        </NavLink>
                        <NavLink to="/projects"
                            className={({ isActive }) =>
                                isActive
                                ? "rounded-3xl text-center bg-amber-500 px-3 py-2 font-medium text-white"
                                : "rounded-3xl px-3 py-2 font-medium text-gray-400 hover:bg-gray-200"
                            }
                            >
                            Projects
                        </NavLink>
                        <NavLink to="/get-involved"
                            className={({ isActive }) =>
                                isActive
                                ? "rounded-3xl text-center bg-amber-500 px-3 py-2 font-medium text-white"
                                : "rounded-3xl px-3 py-2 font-medium text-gray-400 hover:bg-gray-200"
                            }
                            >
                            Get Involved
                        </NavLink>
                        <NavLink to="/news-and-stories"
                            className={({ isActive }) =>
                                isActive
                                ? "rounded-3xl text-center bg-amber-500 px-3 py-2 font-medium text-white"
                                : "rounded-3xl px-3 py-2 font-medium text-gray-400 hover:bg-gray-200"
                            }
                            >
                            News & Stories
                        </NavLink>
                    </nav>

                    <Button  value='Donate' />
                </header>
            </div>
        </>
    )
}

export default NavBar