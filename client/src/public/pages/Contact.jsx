import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Send, 
    Phone, 
    Mail, 
    MapPin, 
    Clock, 
    MessageCircle,
    Instagram,
    Twitter,
    Linkedin,
    CheckCircle
} from 'lucide-react';
import { toast } from 'react-toastify';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        toast.success("Thank you! We'll get back to you shortly.");
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    return (
        <div className="pt-20">
            {/* Header */}
            <section className="py-24 bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6"
                    >
                        Let's Connect
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-500 max-w-2xl mx-auto"
                    >
                        Have a question about our products or need a custom solution? Our team is here to help you.
                    </motion.p>
                </div>
            </section>

            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-8">Contact Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                                {[
                                    { icon: <Phone size={24} />, title: 'Call Us', info: '+91 99951 66621', sub: 'Mon-Sat from 10am to 6pm.' },
                                    { icon: <Mail size={24} />, title: 'Email Us', info: 'info@wizzo.in', sub: 'Our friendly team is here to help.' },
                                    {
  icon: <MapPin size={24} />,
  title: 'Visit Us',
  info: `1st Floor, Kalody Tower,
Malappuram Dist,  


`,
  sub: 'Kerala, India – 676306.'
}
                                ].map((item, i) => (
                                    <motion.div 
                                        key={i}
                                        {...fadeInUp}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex gap-6 p-8 bg-slate-50 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500"
                                    >
                                        <div className="w-14 h-14 bg-white text-primary-600 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-all">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                                            <p className="text-primary-600 font-bold mb-1">{item.info}</p>
                                            <p className="text-slate-500 text-sm">{item.sub}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-slate-900 mb-6">Follow Our Journey</h3>
                            <div className="flex gap-4">
                                {[Instagram, Twitter, Linkedin, MessageCircle].map((Icon, i) => (
                                    <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary-600 hover:text-white transition-all">
                                        <Icon size={24} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-10 md:p-12 rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/50"
                    >
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle size={48} />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                                <p className="text-slate-500 text-lg mb-8">We've received your inquiry and will respond within 24 hours.</p>
                                <button onClick={() => setSubmitted(false)} className="text-primary-600 font-bold hover:underline">Send another message</button>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-3xl font-bold text-slate-900 mb-2">Send us a message</h3>
                                <p className="text-slate-500 mb-10">Fill out the form below and we'll get back to you shortly.</p>
                                
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                            <input type="text" required className="input-field" placeholder="Enter Your Name..." />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                            <input type="email" required className="input-field" placeholder="Enter Your Email..." />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                                        <input type="text" required className="input-field" placeholder="Enter Subject..." />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                                        <textarea required className="input-field min-h-[150px]" placeholder="How can we help you?"></textarea>
                                    </div>
                                    <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 py-4">
                                        Send Message <Send size={20} />
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
