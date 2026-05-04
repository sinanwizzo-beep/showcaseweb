import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Package,
    TrendingUp,
    Eye,
    PlusCircle,
    ArrowUpRight,
    Clock
} from 'lucide-react';
import { productAPI, SERVER_URL } from '../../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        featuredProducts: 0,
        recentProducts: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await productAPI.getAll();
                setStats({
                    totalProducts: data.length,
                    featuredProducts: data.filter(p => p.featured).length,
                    recentProducts: data.slice(-5).reverse()
                });
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { label: 'Total Products', value: stats.totalProducts, icon: <Package />, color: 'bg-primary-500' },
        { label: 'Featured Items', value: stats.featuredProducts, icon: <TrendingUp />, color: 'bg-indigo-500' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
                    <p className="text-slate-500 mt-1">Welcome back, here's what's happening with your catalogue.</p>
                </div>
                <Link to="/admin/products/add" className="btn-primary flex items-center gap-2">
                    <PlusCircle size={20} />
                    New Product
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {statCards.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl text-white ${stat.color}`}>
                                {React.cloneElement(stat.icon, { size: 24 })}
                            </div>
                        </div>
                        <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
                        <p className="text-3xl font-bold text-slate-900 mt-1">{loading ? '...' : stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-8">
                {/* Recent Products Table */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                        <h3 className="font-bold text-slate-900">Recently Added</h3>
                        <Link to="/admin/products" className="text-primary-600 text-sm font-semibold hover:underline">View All</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase">Product</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase">Category</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase">Date</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {stats.recentProducts.map((product) => (
                                    <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                                                    {product.images?.[0] && (
                                                        <img src={`${SERVER_URL}${product.images[0]}`} alt="" className="w-full h-full object-cover" />
                                                    )}
                                                </div>
                                                <span className="font-medium text-slate-900">{product.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{product.category}</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">{product.createdAt}</td>
                                        <td className="px-6 py-4 text-right">
                                            {product.featured ? (
                                                <span className="px-2 py-1 bg-amber-50 text-amber-600 rounded-md text-xs font-bold">Featured</span>
                                            ) : (
                                                <span className="px-2 py-1 bg-slate-50 text-slate-500 rounded-md text-xs font-bold">Standard</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {!loading && stats.recentProducts.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-slate-400 italic">No products found. Start by adding one!</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
