import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div className="mb-6 md:mb-0">
                        <h2 className="text-3xl font-bold tracking-tighter mb-2">SLIDER</h2>
                        <p className="text-gray-400 text-sm">Creative Digital Agency</p>
                    </div>
                    <div className="flex flex-wrap gap-6">
                        <Link to="/company" className="text-sm hover:text-gray-300 transition-colors">COMPANY</Link>
                        <Link to="/service" className="text-sm hover:text-gray-300 transition-colors">SERVICE</Link>
                        <Link to="/price" className="text-sm hover:text-gray-300 transition-colors">PRICE</Link>
                        <Link to="/news" className="text-sm hover:text-gray-300 transition-colors">NEWS</Link>
                        <Link to="/contact" className="text-sm hover:text-gray-300 transition-colors">CONTACT</Link>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800">
                    <p className="text-xs text-gray-500">© 2024 SLIDER Inc. All Rights Reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
