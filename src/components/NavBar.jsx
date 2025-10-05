import { Link } from "react-router-dom";
import { useState } from "react";

export default function NavBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <div className="relative z-30">
            {/* Desktop Navigation */}
            <div className="hidden md:flex justify-between items-center px-4 md:px-12 lg:px-40 py-4">
                <div>
                    <Link to="/">
                        <h2 className="px-3 py-2 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-sm lg:text-base">
                            krivan's credit card list
                        </h2>
                    </Link>
                </div>

                <div className="flex gap-x-6 lg:gap-x-12 justify-center items-center">
                    <Link to="/god-tier">
                        <h2 className="px-3 py-2 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-sm lg:text-base whitespace-nowrap">
                            god-tier
                        </h2>
                    </Link>

                    <Link to="/sweet-spot">
                        <h2 className="px-3 py-2 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-sm lg:text-base whitespace-nowrap">
                            sweet-spot
                        </h2>
                    </Link>

                    <Link to="/must-have">
                        <h2 className="px-3 py-2 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-sm lg:text-base whitespace-nowrap">
                            must-have
                        </h2>
                    </Link>
                </div>

                <div>
                    <h2 className="px-3 py-2 transition-all duration-200 ease-in-out cursor-pointer text-white 
                    hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-sm lg:text-base">
                        extra button
                    </h2>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex justify-between items-center px-4 py-4">
                <div>
                    <Link to="/" onClick={closeMenu}>
                        <h2 className="px-2 py-1 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-sm">
                            krivan's cards
                        </h2>
                    </Link>
                </div>

                <button
                    onClick={toggleMenu}
                    className="text-white hover:text-purple-400 transition-colors duration-200 p-2 z-50"
                    aria-label="Toggle menu"
                >
                    <div className="w-6 h-6 flex flex-col justify-center items-center">
                        <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                            isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                        }`}></span>
                        <span className={`block w-6 h-0.5 bg-current transition-all duration-300 mt-1 ${
                            isMenuOpen ? 'opacity-0' : ''
                        }`}></span>
                        <span className={`block w-6 h-0.5 bg-current transition-all duration-300 mt-1 ${
                            isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                        }`}></span>
                    </div>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`md:hidden absolute top-full left-0 w-full bg-gray-900/98 backdrop-blur-sm border-t border-purple-400/20 z-40 transition-all duration-300 ${
                isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
            }`}>
                <div className="flex flex-col px-4 py-6 space-y-4">
                    <Link to="/god-tier" onClick={closeMenu}>
                        <h2 className="px-3 py-3 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-base border-b border-gray-700/50 hover:bg-purple-400/10 rounded-md">
                            god-tier
                        </h2>
                    </Link>

                    <Link to="/sweet-spot" onClick={closeMenu}>
                        <h2 className="px-3 py-3 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-base border-b border-gray-700/50 hover:bg-purple-400/10 rounded-md">
                            sweet-spot
                        </h2>
                    </Link>

                    <Link to="/must-have" onClick={closeMenu}>
                        <h2 className="px-3 py-3 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-base border-b border-gray-700/50 hover:bg-purple-400/10 rounded-md">
                            basic-underrated-must-have
                        </h2>
                    </Link>

                    <div className="pt-2">
                        <h2 className="px-3 py-3 transition-all duration-200 ease-in-out cursor-pointer text-white 
                        hover:text-purple-400 hover:drop-shadow-[0_0_6px_rgba(168,85,247,0.8)] text-base hover:bg-purple-400/10 rounded-md">
                            lol just an extra button
                        </h2>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Background Overlay */}
            {isMenuOpen && (
                <div 
                    className="md:hidden fixed inset-0 bg-black/50 z-30"
                    onClick={closeMenu}
                ></div>
            )}
        </div>
    );
}