import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    ShieldCheck,
    Zap,
    Globe,
    Package,
    ChevronRight,
    Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { productAPI, settingsAPI } from '../../services/api';

const Home = () => {
    const [settings, setSettings] = useState(null);
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const settingsRes = await settingsAPI.get();
                setSettings(settingsRes.data);

                const productsRes = await productAPI.getAll();
                setFeaturedProducts(productsRes.data.filter(p => p.featured).slice(0, 4));
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20">
                {/* Background Decor */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-full h-full bg-slate-900">
                        <img
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
                            alt="Background"
                            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
                        />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/80 to-primary-900/40"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 font-bold text-xs uppercase tracking-widest mb-6">
                                <Star size={14} className="fill-current" /> SOFTWARE & WEB PROJECTS
                            </span>
                            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6">
                                {settings?.heroTitle || 'Future of Product Management'}
                            </h1>
                            <p className="text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
                                {settings?.heroSubtitle || 'Seamlessly manage and showcase your premium products with our state-of-the-art CMS solution.'}
                            </p>
                            <div className="flex flex-col sm:row items-center gap-4">
                                <Link to="/products" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 text-lg px-8 py-4">
                                    View Project <ArrowRight size={20} />
                                </Link>
                                <Link to="/about" className="w-full sm:w-auto text-white font-bold hover:text-primary-400 transition-colors px-8 py-4 flex items-center justify-center gap-2 group">
                                    Our Story <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
                >
                    <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                    </div>
                </motion.div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <motion.h2 {...fadeInUp} className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why Businesses Choose Us</motion.h2>
                        <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-lg text-slate-500 leading-relaxed">We build scalable, high-performance web and software solutions using modern technologies, focusing on user experience and real business impact.</motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <ShieldCheck size={32} />, title: 'Scalable Solutions', desc: 'We design and develop applications that grow with your business, ensuring long-term performance and flexibility.' },
                            { icon: <Zap size={32} />, title: 'Modern Tech Stack', desc: 'We use technologies like React, Node.js, cloud services, and modern frameworks to deliver fast and reliable solutions.' },
                            { icon: <Globe size={32} />, title: 'Client-Focused Development', desc: 'We work closely with clients to understand their needs and deliver solutions that solve real-world problems.' }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                {...fadeInUp}
                                transition={{ delay: 0.1 * (i + 1) }}
                                className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 group"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-primary-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-primary-600/30 group-hover:scale-110 transition-transform duration-500">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Showcase */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div className="max-w-5xl">
                            <motion.h2 {...fadeInUp} className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Projects</motion.h2>
                            <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-slate-500 text-lg">Explore a curated collection of our latest software solutions, web applications, and innovative digital products.</motion.p>
                        </div>
                        <Link to="/products" className="text-primary-600 font-bold hover:underline flex items-center gap-2 whitespace-nowrap">
                            View all projects <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map((product, i) => (
                            <motion.div
                                key={product.id}
                                {...fadeInUp}
                                transition={{ delay: 0.1 * (i + 1) }}
                                className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
                            >
                                <div className="aspect-[4/3] relative overflow-hidden">
                                    {product.images?.[0] ? (
                                        <img
                                            src={`${SERVER_URL}${product.images[0]}`}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                                            <Package size={48} />
                                        </div>
                                    )}
                                    <div className="absolute top-4 right-4">
                                        <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-primary-600 uppercase tracking-widest shadow-sm">
                                            Featured
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-primary-600 text-xs font-bold uppercase tracking-widest mb-2">{product.category}</p>
                                    <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{product.name}</h4>
                                    <p className="text-slate-500 text-sm mb-6 line-clamp-2">{product.shortDescription}</p>
                                    <Link to={`/products/${product.id}`} className="flex items-center justify-between w-full p-4 bg-slate-50 rounded-2xl group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 font-bold">
                                        View Details <ChevronRight size={18} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6">
                <div className="max-w-5xl mx-auto rounded-[40px] bg-primary-600 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="relative z-10 p-12 md:p-20 text-center">
                        <motion.h2 {...fadeInUp} className="text-3xl md:text-5xl font-bold text-white mb-6">Need Powerful Software or Web Solutions?</motion.h2>
                        <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-white/80 text-xl max-w-2xl mx-auto mb-10">Discover innovative software systems, scalable web applications, and custom digital platforms crafted to accelerate your business growth.</motion.p>
                        <motion.div {...fadeInUp} transition={{ delay: 0.3 }} className="flex flex-wrap justify-center gap-4">
                            <Link to="/products" className="bg-white text-primary-600 px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform">Start Your Project</Link>
                            <Link to="/contact" className="border-2 border-white/20 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">Request Consultation</Link>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
