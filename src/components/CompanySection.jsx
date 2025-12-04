import React from 'react';
import { motion } from 'framer-motion';
import companyBg from '../assets/company-bg.png';
import { Link } from 'react-router-dom';

const CompanySection = () => {
    return (
        <section className="relative py-24 bg-white text-black overflow-hidden">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
                <motion.div
                    className="w-full md:w-1/2 mb-12 md:mb-0"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img src={companyBg} alt="Company Office" className="w-full h-auto rounded-lg shadow-xl" />
                </motion.div>

                <motion.div
                    className="w-full md:w-1/2 md:pl-16"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">WHO WE ARE</h2>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        We are a team of passionate creators, developers, and strategists.
                        We believe in the power of design to transform businesses and connect people.
                        Our mission is to deliver exceptional digital experiences that leave a lasting impact.
                    </p>
                    <Link
                        to="/company"
                        className="inline-block px-8 py-3 border-2 border-black text-black font-bold hover:bg-black hover:text-white transition-colors duration-300"
                    >
                        VIEW MORE
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default CompanySection;
