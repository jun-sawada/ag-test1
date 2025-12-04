import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroBg}
                    alt="Hero Background"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center text-white px-4">
                <motion.h1
                    className="text-5xl md:text-8xl font-bold tracking-tighter mb-6"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    DIGITAL <br /> CREATIVE
                </motion.h1>

                <motion.p
                    className="text-lg md:text-2xl font-light tracking-widest mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                    WE BUILD THE FUTURE
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <div className="animate-bounce mt-10">
                        <span className="text-white text-opacity-70 text-sm tracking-widest">SCROLL</span>
                        <div className="w-[1px] h-16 bg-white mx-auto mt-2 opacity-50"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
