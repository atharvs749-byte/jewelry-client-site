import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { cartItems } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Brand Heritage', path: '/about' },
        { name: `Interest List (${cartItems.length})`, path: '/bookings' },
    ];

    const isHome = location.pathname === '/';
    const isTransparent = isHome && !scrolled;

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link to="/" className={`text-2xl font-lora font-medium tracking-wide transition-colors duration-500 ${isTransparent ? 'text-white drop-shadow-lg' : 'text-textMain'}`}>
                    AÉRE
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-12 items-center">
                    <Link
                        to="/"
                        className={`text-sm uppercase tracking-widest transition-colors duration-500 ${isTransparent ? 'text-white/80 hover:text-white drop-shadow-md' : 'text-textMain/70 hover:text-accentSag'} ${location.pathname === '/' ? (isTransparent ? 'text-white font-medium' : 'text-accentSag font-medium') : ''}`}
                    >
                        Home
                    </Link>

                    {/* Categories Dropdown */}
                    <div className="relative group">
                        <Link
                            to="/shop"
                            className={`text-sm uppercase tracking-widest transition-colors duration-500 flex items-center gap-1 pb-2 ${isTransparent ? 'text-white/80 hover:text-white drop-shadow-md' : 'text-textMain/70 hover:text-accentSag'} ${location.pathname.startsWith('/shop') ? (isTransparent ? 'text-white font-medium' : 'text-accentSag font-medium') : ''}`}
                        >
                            Categories
                        </Link>
                        {/* Dropdown Menu */}
                        <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500`}>
                            <div className="bg-white text-textMain shadow-2xl rounded border border-textMain/5 py-4 w-48 flex flex-col animate-in slide-in-from-top-2">
                                <Link to="/shop?category=rings" className="px-6 py-2 text-sm text-textMain/70 hover:text-accentSag hover:bg-background transition-colors duration-300">Rings</Link>
                                <Link to="/shop?category=necklaces" className="px-6 py-2 text-sm text-textMain/70 hover:text-accentSag hover:bg-background transition-colors duration-300">Necklaces</Link>
                                <Link to="/shop?category=earrings" className="px-6 py-2 text-sm text-textMain/70 hover:text-accentSag hover:bg-background transition-colors duration-300">Earrings</Link>
                                <Link to="/shop?category=bracelets" className="px-6 py-2 text-sm text-textMain/70 hover:text-accentSag hover:bg-background transition-colors duration-300">Bracelets</Link>
                                <div className="h-px bg-textMain/10 my-2 mx-4"></div>
                                <Link to="/shop" className="px-6 py-2 text-xs uppercase tracking-[0.1em] font-medium text-textMain hover:text-accentSag transition-colors duration-300">View All</Link>
                            </div>
                        </div>
                    </div>

                    <Link
                        to="/about"
                        className={`text-sm uppercase tracking-widest transition-colors duration-500 ${isTransparent ? 'text-white/80 hover:text-white drop-shadow-md' : 'text-textMain/70 hover:text-accentSag'} ${location.pathname === '/about' ? (isTransparent ? 'text-white font-medium' : 'text-accentSag font-medium') : ''}`}
                    >
                        Brand Heritage
                    </Link>

                    <Link
                        to="/bookings"
                        className={`text-sm uppercase tracking-widest transition-colors duration-500 relative flex items-center gap-2 ${isTransparent ? 'text-white/80 hover:text-white drop-shadow-md' : 'text-textMain/70 hover:text-accentSag'} ${location.pathname === '/bookings' ? (isTransparent ? 'text-white font-medium' : 'text-accentSag font-medium') : ''}`}
                    >
                        <ShoppingBag size={18} />
                        <span className="hidden lg:inline">Interest List</span>
                        {cartItems.length > 0 && (
                            <span className="absolute -top-2 -right-3 bg-accentSag text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                                {cartItems.length}
                            </span>
                        )}
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={`md:hidden ${isTransparent ? 'text-white drop-shadow-lg' : 'text-textMain'}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-background border-t border-textMain/10 py-6 px-6 flex flex-col space-y-6 shadow-lg transition-all duration-500 origin-top animate-in slide-in-from-top-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-lora tracking-wide text-textMain hover:text-accentSag transition-colors duration-300"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
