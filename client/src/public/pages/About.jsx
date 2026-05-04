import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, Award, TrendingUp, Heart, Globe, Zap } from 'lucide-react';

const About = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="relative py-24 bg-slate-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
                        alt="Team"
                        className="w-full h-full object-cover opacity-20"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-7xl font-extrabold text-white mb-6"
                    >
                        Building Digital Solutions
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-400 max-w-3xl mx-auto"
                    >
                       We are a passionate software and web development team dedicated to building smart, scalable, and user-focused digital solutions that help businesses grow faster.
                    </motion.p>
                </div>
            </section>

            {/* Mission/Vision */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
                    <motion.div {...fadeInUp} className="p-12 rounded-[40px] bg-slate-50 border border-slate-100">
                        <div className="w-16 h-16 bg-primary-600 text-white rounded-2xl flex items-center justify-center mb-8">
                            <Target size={32} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
                        <p className="text-lg text-slate-600 leading-relaxed">
                           To empower businesses with innovative software systems, responsive web applications, and smart digital solutions that simplify operations, improve efficiency, and drive long-term growth.
                        </p>
                    </motion.div>

                    <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="p-12 rounded-[40px] bg-primary-600 text-white shadow-2xl shadow-primary-600/30">
                        <div className="w-16 h-16 bg-white text-primary-600 rounded-2xl flex items-center justify-center mb-8">
                            <Eye size={32} />
                        </div>
                        <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
                        <p className="text-lg text-primary-50/90 leading-relaxed">
                           To become a trusted technology partner known for delivering scalable software products, modern web experiences, and future-ready digital platforms that transform ideas into success.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Clients Choose Us</h2>
                        <p className="text-slate-500 text-lg">We combine technology, creativity, and business understanding to deliver software and web solutions that create measurable impact.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <Heart size={32} />, title: 'Client-Centered Approach', desc: 'Every project is built around your business goals, user needs, and long-term scalability requirements.' },
                            { icon: <Award size={32} />, title: 'High-Performance Development', desc: 'We develop secure, optimized, and maintainable software systems with a strong focus on performance and clean architecture.' },
                            { icon: <Users size={32} />, title: 'Collaborative Execution', desc: 'We work closely with clients through every stage — planning, design, development, testing, and deployment.' },
                            { icon: <TrendingUp size={32} />, title: 'Innovation Driven', desc: 'By staying aligned with modern technologies and market trends, we build future-ready digital products.' },
                            { icon: <Globe size={32} />, title: 'Scalable Solutions', desc: 'Our systems are designed to grow with your business, supporting expansion, automation, and higher user demands.' },
                            { icon: <Zap size={32} />, title: 'Fast Delivery Process', desc: 'Using efficient workflows and agile development methods, we ensure timely project completion without compromising quality.' }
                        ].map((value, i) => (
                            <motion.div
                                key={i}
                                {...fadeInUp}
                                transition={{ delay: 0.1 * i }}
                                className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group"
                            >
                                <div className="text-primary-600 mb-6 group-hover:scale-110 transition-transform">{value.icon}</div>
                                <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
                                <p className="text-slate-500">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
