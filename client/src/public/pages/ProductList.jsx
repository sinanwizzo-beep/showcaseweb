import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    ChevronRight,
    Package,
    LayoutGrid,
    List,
    SlidersHorizontal
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { productAPI } from '../../services/api';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [viewMode, setViewMode] = useState('grid'); // grid or list

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await productAPI.getAll();
                setProducts(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="pt-32 pb-24 min-h-screen bg-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our Project</h1>
                        <p className="text-lg text-slate-500">Explore our portfolio of innovative software systems, web platforms, and custom-built digital solutions.</p>
                    </div>
                    <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-primary-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <LayoutGrid size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-primary-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <List size={20} />
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 sticky top-28">
                            <div className="flex items-center gap-2 text-slate-900 font-bold text-lg mb-4">
                                <SlidersHorizontal size={20} className="text-primary-600" />
                                <span>Refine Search</span>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Search</label>
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="Project name..."
                                        className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-slate-50">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Category</label>
                                <div className="flex flex-col gap-2">
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setCategoryFilter(cat)}
                                            className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all ${categoryFilter === cat
                                                    ? 'bg-primary-50 text-primary-600'
                                                    : 'text-slate-600 hover:bg-slate-50'
                                                }`}
                                        >
                                            {cat}
                                            {categoryFilter === cat && <ChevronRight size={16} />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product List */}
                    <div className="lg:col-span-3">
                        <AnimatePresence mode="popLayout">
                            <motion.div
                                layout
                                className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}
                            >
                                {filteredProducts.map((product) => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className={`group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''
                                            }`}
                                    >
                                        <div className={`${viewMode === 'list' ? 'w-full md:w-64 h-64 flex-shrink-0' : 'aspect-[4/3]'} relative overflow-hidden`}>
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
                                            {product.featured && (
                                                <div className="absolute top-4 right-4">
                                                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-primary-600 uppercase tracking-widest shadow-sm border border-primary-500/20">
                                                        Featured
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-8 flex flex-col justify-center flex-grow">
                                            <p className="text-primary-600 text-xs font-bold uppercase tracking-widest mb-2">{product.category}</p>
                                            <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors">{product.name}</h3>
                                            <p className="text-slate-500 mb-8 line-clamp-2">{product.shortDescription}</p>
                                            <div className="flex items-center justify-between gap-4 mt-auto">
                                                <Link to={`/products/${product.id}`} className="btn-primary py-3 px-8 text-sm">
                                                    View Details
                                                </Link>
                                                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-primary-600 hover:bg-primary-50 transition-all">
                                                    <Search size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>

                        {!loading && filteredProducts.length === 0 && (
                            <div className="py-20 text-center">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300 shadow-sm">
                                    <Package size={40} />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">No products found</h3>
                                <p className="text-slate-500">We couldn't find any products matching your search criteria.</p>
                                <button
                                    onClick={() => { setSearchTerm(''); setCategoryFilter('All'); }}
                                    className="mt-6 text-primary-600 font-bold hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductList;
