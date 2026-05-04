import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    ChevronRight,
    ArrowRight,
    CheckCircle2,
    Play,
    Share2,
    Mail,
    Package,
    ArrowLeft,
    X
} from 'lucide-react';
import { productAPI, settingsAPI, SERVER_URL } from '../../services/api';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [activeVideoIndex, setActiveVideoIndex] = useState(0);
    const [relatedProducts, setRelatedProducts] = useState([]);

    const [showVideo, setShowVideo] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await productAPI.getById(id);
                setProduct(data);

                const allRes = await productAPI.getAll();
                setRelatedProducts(allRes.data.filter(p => p.id !== parseInt(id)).slice(0, 3));
                window.scrollTo(0, 0);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const getEmbedUrl = (url) => {
        if (!url) return '';
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        const videoId = (match && match[2].length === 11) ? match[2] : null;
        
        if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0&modestbranding=1&playlist=${videoId}&loop=1`;
        }
        return url;
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
        </div>
    );

    if (!product) return <div>Product not found</div>;

    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                {/* Breadcrumb */}
                <Link to="/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 font-bold mb-12 transition-colors group">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                    {/* Gallery section */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="aspect-[4/3] rounded-[40px] overflow-hidden bg-white border border-slate-100 shadow-xl relative group"
                        >
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeImage}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    src={`http://localhost:5000${product.images[activeImage]}`}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>
                            {product.featured && (
                                <div className="absolute top-8 left-8">
                                    <span className="px-4 py-2 bg-primary-600 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                                        Premium Choice
                                    </span>
                                </div>
                            )}
                        </motion.div>

                        <div className="grid grid-cols-4 gap-4">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary-500 ring-4 ring-primary-500/10' : 'border-transparent hover:border-slate-200 bg-white'
                                        }`}
                                >
                                    <img src={`${SERVER_URL}${img}`} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col py-4">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <p className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">{product.category}</p>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">{product.name}</h1>
                            <p className="text-xl text-slate-600 leading-relaxed mb-8">{product.shortDescription}</p>

                            <div className="space-y-4 mb-10">
                                {product.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 text-slate-700">
                                        <div className="flex-shrink-0 w-6 h-6 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                                            <CheckCircle2 size={16} />
                                        </div>
                                        <span className="font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:row items-center gap-4 pt-10 border-t border-slate-100">
                               
                                <Link to="/contact" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 text-lg px-12">
                                    Send Inquiry <Mail size={20} />
                                </Link>
                                {/* <button className="p-4 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-slate-500">
                                    <Share2 size={24} />
                                </button> */}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Full Width Video Showcase */}
                {product.videoUrls && product.videoUrls.length > 0 && (
                    <motion.section 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-24"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-2">Video Showcase</h3>
                                <p className="text-slate-500">Experience the product in action through our curated video gallery.</p>
                            </div>
                            <div className="flex gap-3">
                                <button 
                                    onClick={() => setActiveVideoIndex(prev => (prev > 0 ? prev - 1 : product.videoUrls.length - 1))}
                                    className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm group"
                                >
                                    <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                                </button>
                                <button 
                                    onClick={() => setActiveVideoIndex(prev => (prev < product.videoUrls.length - 1 ? prev + 1 : 0))}
                                    className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm group"
                                >
                                    <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>

                        <div className="relative aspect-video rounded-[40px] overflow-hidden bg-slate-900 shadow-2xl shadow-slate-900/20 border border-slate-800">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeVideoIndex}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.5 }}
                                    className="w-full h-full"
                                >
                                    <iframe
                                        src={getEmbedUrl(product.videoUrls[activeVideoIndex])}
                                        className="w-full h-full"
                                        allow="autoplay; encrypted-media"
                                        allowFullScreen
                                        title={`Product Video ${activeVideoIndex + 1}`}
                                    ></iframe>
                                </motion.div>
                            </AnimatePresence>
                            
                            {/* Video Counter Overlay */}
                            <div className="absolute bottom-8 left-8">
                                <div className="px-6 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-white font-bold text-xs uppercase tracking-widest">
                                    Video {activeVideoIndex + 1} of {product.videoUrls.length}
                                </div>
                            </div>
                        </div>
                    </motion.section>
                )}

                {/* Rich Description & Sidebar */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-24">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-sm border border-slate-100">
                            <h3 className="text-3xl font-bold text-slate-900 mb-8">Product Overview</h3>
                            <div className="prose prose-slate max-w-none">
                                <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line">
                                    {product.fullDescription}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-primary-600 p-10 rounded-[40px] text-white sticky top-28">
                            <h4 className="text-2xl font-bold mb-4">Interested?</h4>
                            <p className="text-primary-100 mb-8">Our team is ready to provide you with a detailed quote and technical consultation.</p>
                            <Link to="/contact" className="block w-full text-center bg-white text-primary-600 py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all">
                                Contact Our Experts
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section>
                        <h3 className="text-3xl font-bold text-slate-900 mb-12">You May Also Like</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedProducts.map(p => (
                                <Link key={p.id} to={`/products/${p.id}`} className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                                    <div className="aspect-video relative overflow-hidden">
                                        <img
                                            src={`http://localhost:5000${p.images[0]}`}
                                            alt={p.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{p.name}</h4>
                                        <p className="text-slate-500 text-sm line-clamp-1">{p.shortDescription}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ProductDetail;
