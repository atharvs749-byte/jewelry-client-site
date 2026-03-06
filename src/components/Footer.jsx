import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-textMain text-white pt-24 pb-12 border-t border-textMain/10">
            <div className="max-w-[90rem] mx-auto px-6 md:px-12 xl:px-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:text-left font-light">
                {/* Brand Column */}
                <div className="lg:pr-12">
                    <h2 className="text-3xl font-lora mb-6 tracking-wide text-white">AÉRE</h2>
                    <p className="text-white/60 leading-relaxed font-inter text-sm mb-8">
                        The vanguard of quiet luxury. We craft minimalist, monumental jewelry focusing on the silent space between earth's finest raw materials.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="text-white/50 hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="text-white/50 hover:text-white transition-colors">Pinterest</a>
                    </div>
                </div>

                {/* Categories Column */}
                <div>
                    <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-white/50 mb-6">Archive</h3>
                    <ul className="space-y-4 font-inter text-sm">
                        <li><Link to="/shop?category=rings" className="text-white/80 hover:text-accentSag transition-colors duration-500">Rings</Link></li>
                        <li><Link to="/shop?category=necklaces" className="text-white/80 hover:text-accentSag transition-colors duration-500">Necklaces</Link></li>
                        <li><Link to="/shop?category=earrings" className="text-white/80 hover:text-accentSag transition-colors duration-500">Earrings</Link></li>
                        <li><Link to="/shop?category=bracelets" className="text-white/80 hover:text-accentSag transition-colors duration-500">Bracelets</Link></li>
                        <li><Link to="/shop" className="text-white/80 hover:text-accentSag transition-colors duration-500">View Complete Archive</Link></li>
                    </ul>
                </div>

                {/* Customer Care Column */}
                <div>
                    <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-white/50 mb-6">Atelier Services</h3>
                    <ul className="space-y-4 font-inter text-sm">
                        <li><a href="#" className="text-white/80 hover:text-accentSag transition-colors duration-500">Bespoke Appointments</a></li>
                        <li><a href="#" className="text-white/80 hover:text-accentSag transition-colors duration-500">Shipping & Delivery</a></li>
                        <li><a href="#" className="text-white/80 hover:text-accentSag transition-colors duration-500">Returns & Exchanges</a></li>
                        <li><a href="#" className="text-white/80 hover:text-accentSag transition-colors duration-500">Jewelry Care</a></li>
                        <li><a href="#" className="text-white/80 hover:text-accentSag transition-colors duration-500">Contact The Atelier</a></li>
                    </ul>
                </div>

                {/* Newsletter Column */}
                <div>
                    <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-white/50 mb-6">Journal</h3>
                    <p className="text-white/60 leading-relaxed font-inter text-sm mb-6">
                        Subscribe to receive occasional dispatch notes regarding new materials, private commissions, and atelier insights.
                    </p>
                    <form className="flex border-b border-white/20 pb-2">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="bg-transparent w-full focus:outline-none text-white placeholder-white/40 text-sm font-inter"
                        />
                        <button type="submit" className="text-xs uppercase tracking-[0.1em] text-white/70 hover:text-white transition-colors">
                            Join
                        </button>
                    </form>
                </div>
            </div>

            {/* Bottom Legal / Details */}
            <div className="max-w-[90rem] mx-auto px-6 md:px-12 xl:px-24 mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs tracking-wider font-inter">
                <div>
                    &copy; {new Date().getFullYear()} AÉRE ATELIER. ALL RIGHTS RESERVED.
                </div>
                <div className="flex gap-6 uppercase">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-white transition-colors">Accessibility</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
