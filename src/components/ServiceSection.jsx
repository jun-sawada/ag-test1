import React from 'react';
import { motion } from 'framer-motion';
import serviceBg from '../assets/service-bg.png';

const ServiceSection = () => {
    const services = [
        { title: 'WEB DESIGN', desc: 'Creating stunning and intuitive interfaces.' },
        { title: 'DEVELOPMENT', desc: 'Robust and scalable code solutions.' },
        { title: 'BRANDING', desc: 'Building memorable identities.' },
        { title: 'MARKETING', desc: 'Strategies to grow your audience.' },
    ];

    return (
        <section className="relative py-24 bg-black text-white overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-20">
                <img src={serviceBg} alt="Service Background" className="w-full h-full object-cover" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.h2
                    className="text-4xl md:text-6xl font-bold mb-16 text-center tracking-tighter"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    OUR SERVICE
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="group p-8 border border-gray-800 hover:border-white transition-colors duration-300 bg-black/50 backdrop-blur-sm"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                            <p className="text-gray-400 group-hover:text-gray-200 transition-colors">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceSection;
