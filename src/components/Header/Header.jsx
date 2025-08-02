import React from "react";
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 shadow-lg bg-gray-900 border-b border-gray-800">
            <nav className="px-4 lg:px-6 py-3">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <Link to="/" className="flex items-center space-x-3">
                        <img
                            src="https://img.icons8.com/fluency/96/000000/code.png"
                            className="h-10 sm:h-12"
                            alt="AnandDev Logo"
                        />
                        <span className="self-center text-2xl font-semibold whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
                            AnandDev
                        </span>
                    </Link>
                    
                    <div className="flex items-center lg:order-2 space-x-2">
                        <Link
                            to="#"
                            className="text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-all duration-300"
                        >
                            Log in
                        </Link>
                        <Link
                            to="#"
                            className="text-white bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 px-5 py-2.5 rounded-lg text-sm font-medium shadow-lg hover:shadow-orange-500/30 transition-all duration-300"
                        >
                            Get started
                        </Link>
                    </div>
                    
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <li>
                                <NavLink
                                    to="/"
                                    className={({isActive}) =>
                                        `block py-2 px-3 rounded-lg ${isActive 
                                            ? "text-white bg-gray-800" 
                                            : "text-gray-400 hover:text-white hover:bg-gray-800"} transition-all duration-300`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/about"
                                    className={({isActive}) =>
                                        `block py-2 px-3 rounded-lg ${isActive 
                                            ? "text-white bg-gray-800" 
                                            : "text-gray-400 hover:text-white hover:bg-gray-800"} transition-all duration-300`
                                    }
                                >
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/contact"
                                    className={({isActive}) =>
                                        `block py-2 px-3 rounded-lg ${isActive 
                                            ? "text-white bg-gray-800" 
                                            : "text-gray-400 hover:text-white hover:bg-gray-800"} transition-all duration-300`
                                    }
                                >
                                    Contact
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/Github"
                                    className={({isActive}) =>
                                        `block py-2 px-3 rounded-lg ${isActive 
                                            ? "text-white bg-gray-800" 
                                            : "text-gray-400 hover:text-white hover:bg-gray-800"} transition-all duration-300`
                                    }
                                >
                                    Github
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}