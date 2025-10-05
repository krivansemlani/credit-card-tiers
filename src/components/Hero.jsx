import NavBar from "./NavBar";
import { Link } from "react-router-dom";

export default function Hero() {
    return (
       <div className="relative">
                {/* Main diagonal cut section with multiple animations */}
                <div
                    className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-700 to-indigo-800 text-white relative overflow-hidden"
                    style={{
                        clipPath: 'polygon(0 0, 100% 0, 100% 75%, 0 100%)',
                    }}
                >
                    <NavBar />   
                    
                    {/* Floating background elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute -top-10 -left-10 w-32 h-32 md:w-72 md:h-72 bg-purple-400 rounded-full opacity-10 animate-bounce"></div>
                        <div className="absolute bottom-20 left-1/4 w-32 h-32 md:w-64 md:h-64 bg-pink-400 rounded-full opacity-10 animate-spin" style={{animationDuration: '20s'}}></div>
                    </div>

                    {/* Content Container */}
                    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-8 md:py-16">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-200px)]">
                            
                            {/* Text Content */}
                            <div className="text-left relative z-10 order-2 lg:order-1">
                                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                                    my credit card tiers
                                </h1>
                                <p className="text-lg sm:text-xl md:text-2xl opacity-90 mb-6 md:mb-8">
                                    hours of research + lot of passion!
                                </p>
                                <Link to="/god-tier">
                                    <button className="px-6 py-3 md:px-8 md:py-4 bg-white text-purple-900 font-bold rounded-full hover:bg-purple-100 transform hover:scale-105 transition-all duration-300 text-sm md:text-base">
                                        explore the god tier!
                                    </button>
                                </Link>
                            </div>

                            {/* Credit Card Image */}
                            <div className="relative z-10 order-1 lg:order-2 flex justify-center lg:justify-end">
                                <div className="relative">
                                    <img
                                        src="/images/card.png"
                                        alt="Credit Card"
                                        className="w-64 h-auto sm:w-80 md:w-96 lg:w-[450px] max-w-full transform hover:scale-105 transition-transform duration-300 rounded-2xl "
                                    />
                                    
                                    {/* Glowing effect
                                    <div className="absolute inset-0 bg-purple-400 rounded-2xl opacity-20 blur-xl animate-pulse pointer-events-none"></div> */}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Animated diagonal lines overlay */}
                    <div className="absolute inset-0 pointer-events-none opacity-50 md:opacity-100">
                        <div className="absolute top-1/4 left-0 w-full h-0.5 bg-white opacity-20 transform rotate-12"></div>
                        <div className="absolute top-2/4 left-0 w-full h-0.5 bg-white opacity-10 transform -rotate-12"></div>
                        <div className="absolute top-3/4 left-0 w-full h-0.5 bg-white opacity-15 transform rotate-6"></div>
                    </div>
                </div>
        </div>
    );
}