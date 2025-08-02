import React from "react";

export default function About() {
    return (
        <div className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
            <div className="container m-auto px-6 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-8 lg:items-center lg:gap-12">
                    <div className="md:w-5/12 lg:w-5/12">
                        <div className="relative group">
                            <div className="absolute -inset-2 bg-gradient-to-r from-orange-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
                            <img
                                src="https://tailus.io/sources/blocks/left-image/preview/images/startup.png"
                                alt="React development"
                                className="relative rounded-lg shadow-2xl transform transition duration-500 group-hover:scale-105"
                            />
                        </div>
                    </div>
                    <div className="md:w-7/12 lg:w-6/12">
                        <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                            We Craft Digital Experiences With <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Passion</span>
                        </h2>
                        <p className="mt-8 text-lg text-gray-300">
                            Our team of dedicated developers breathes life into ideas through cutting-edge React development. We blend creativity with technology to build solutions that matter.
                        </p>
                        
                        <div className="mt-10 space-y-4">
                            <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0 bg-gray-700 p-2 rounded-full text-orange-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white">Lightning Fast</h4>
                                    <p className="text-gray-400">Optimized performance for seamless user experiences</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0 bg-gray-700 p-2 rounded-full text-purple-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white">Secure by Design</h4>
                                    <p className="text-gray-400">Built with security best practices from the ground up</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0 bg-gray-700 p-2 rounded-full text-blue-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white">Scalable Solutions</h4>
                                    <p className="text-gray-400">Architected to grow with your business needs</p>
                                </div>
                            </div>
                        </div>
                        
                        <button className="mt-12 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300 transform hover:-translate-y-1">
                            Learn More About Us
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}