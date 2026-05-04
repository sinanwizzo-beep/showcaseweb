import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, ArrowRight, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { settingsAPI } from '../services/api';

const PublicLayout = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [settings, setSettings] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        
        const fetchSettings = async () => {
            try {
                const { data } = await settingsAPI.get();
                setSettings(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchSettings();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu and scroll to top on route change
    useEffect(() => {
        setIsOpen(false);
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/products' },
        { name: 'Services', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const isHomePage = location.pathname === '/';

    return (
        <div className="min-h-screen flex flex-col font-sans">
            {/* Navigation */}
            <nav className={`fixed w-full z-[100] transition-all duration-500 ${
                (isScrolled || isOpen || !isHomePage) ? 'bg-white/90 backdrop-blur-xl shadow-lg py-4' : 'bg-transparent py-6'
            }`}>
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <Link 
                        to="/" 
                        className="flex items-center gap-3 group"
                        onClick={() => {
                            if (location.pathname === '/') {
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }
                        }}
                    >
                        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform duration-300">
                            {settings?.logo ? (
                                <img src={`${SERVER_URL}${settings.logo}`} alt="Logo" className="w-full h-full object-contain p-1" />
                            ) : 'P'}
                        </div>
                        <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                            (isScrolled || isOpen || !isHomePage) ? 'text-slate-900' : 'text-white'
                        }`}>
                            {settings?.companyName || 'Product Showcase'}
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.path} 
                                to={link.path}
                                onClick={() => {
                                    if (location.pathname === link.path) {
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }
                                }}
                                className={`text-sm font-semibold transition-all duration-300 hover:text-primary-500 relative py-2 ${
                                    (isScrolled || !isHomePage) ? 'text-slate-600' : 'text-white/90'
                                } ${location.pathname === link.path ? 'text-primary-500' : ''}`}
                            >
                                {link.name}
                                {location.pathname === link.path && (
                                    <motion.div layoutId="navUnderline" className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-500" />
                                )}
                            </Link>
                        ))}
                        <Link to="/products" className="btn-primary py-2.5 px-6 text-sm">
                            View Portfolio 
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className={`md:hidden p-2 rounded-xl transition-colors ${
                            (isScrolled || isOpen || !isHomePage) ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
                        }`}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
 
                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
                        >
                            <div className="px-6 py-8 flex flex-col gap-6">
                                {navLinks.map((link) => (
                                    <Link 
                                        key={link.path} 
                                        to={link.path}
                                        onClick={() => {
                                            if (location.pathname === link.path) {
                                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                            }
                                        }}
                                        className={`text-2xl font-bold text-slate-900 ${location.pathname === link.path ? 'text-primary-600' : ''}`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <Link to="/products" className="btn-primary text-center">
                                    Browse Products
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-slate-950 text-white pt-20 pb-10">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
                                P
                            </div>
                            <span className="text-2xl font-bold tracking-tight">
                                {settings?.companyName || 'Product Showcase'}
                            </span>
                        </div>
                        <p className="text-slate-400 max-w-sm text-lg leading-relaxed">
                            {settings?.tagline || 'Redefining excellence in every product we create.'}
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-slate-400">
                            {navLinks.map(link => (
                                <li key={link.path}>
                                    <Link 
                                        to={link.path} 
                                        onClick={() => {
                                            if (location.pathname === link.path) {
                                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                            }
                                        }}
                                        className="hover:text-primary-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li>{settings?.address || '123 Business Avenue, Tech City'}</li>
                            <li>{settings?.contactEmail || 'contact@example.com'}</li>
                            <li>{settings?.contactPhone || '+1 234 567 890'}</li>
                        </ul>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6 text-slate-500 text-sm">
                    <p>© 2026 {settings?.companyName}. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
