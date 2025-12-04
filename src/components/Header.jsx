import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    const navItems = [
        { name: 'HOME', path: '/' },
        { name: 'COMPANY', path: '/company' },
        { name: 'SERVICE', path: '/service' },
        { name: 'PRICE', path: '/price' },
        { name: 'NEWS', path: '/news' },
        { name: 'CONTACT', path: '/contact' },
    ];

    return (
        <motion.header
            className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold tracking-tighter">
                    <span className={isScrolled ? 'text-black' : 'text-white'}>SLIDER</span>
                </Link>

                <nav className="hidden md:flex space-x-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`text-sm font-medium tracking-widest hover:opacity-70 transition-opacity ${isScrolled ? 'text-black' : 'text-white'
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button (Placeholder) */}
                <button className="md:hidden text-2xl">
                    <span className={isScrolled ? 'text-black' : 'text-white'}>☰</span>
                </button>
            </div>
        </motion.header>
    );
};

export default Header;
