import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    LayoutDashboard, 
    Package, 
    PlusCircle, 
    Settings as SettingsIcon, 
    LogOut, 
    Menu, 
    X,
    ChevronRight,
    Search,
    Bell
} from 'lucide-react';
import { toast } from 'react-toastify';

const AdminLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { path: '/admin', icon: <LayoutDashboard size={22} />, label: 'Dashboard' },
        { path: '/admin/products', icon: <Package size={22} />, label: 'Products' },
        { path: '/admin/products/add', icon: <PlusCircle size={22} />, label: 'Add Product' },
        { path: '/admin/settings', icon: <SettingsIcon size={22} />, label: 'Settings' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        toast.info('Logged out successfully');
        navigate('/admin/login');
    };

    return (
        <div className="flex h-screen bg-slate-50">
            {/* Sidebar */}
            <motion.aside 
                initial={false}
                animate={{ width: isSidebarOpen ? '280px' : '80px' }}
                className="bg-slate-900 text-slate-400 flex flex-col transition-all duration-300 relative z-50"
            >
                <div className="p-6 flex items-center gap-3 overflow-hidden whitespace-nowrap">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex-shrink-0 flex items-center justify-center text-white font-bold text-xl">
                        P
                    </div>
                    {isSidebarOpen && (
                        <span className="text-xl font-bold text-white tracking-tight">Showcase CMS</span>
                    )}
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link 
                                key={item.path} 
                                to={item.path}
                                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group overflow-hidden ${
                                    isActive 
                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20' 
                                    : 'hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                <span className={`${isActive ? 'text-white' : 'group-hover:text-primary-400'}`}>
                                    {item.icon}
                                </span>
                                {isSidebarOpen && (
                                    <span className="font-medium whitespace-nowrap">{item.label}</span>
                                )}
                                {isSidebarOpen && isActive && (
                                    <motion.div layoutId="activeDot" className="ml-auto">
                                        <ChevronRight size={16} />
                                    </motion.div>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group overflow-hidden"
                    >
                        <LogOut size={22} className="flex-shrink-0" />
                        {isSidebarOpen && <span className="font-medium">Logout</span>}
                    </button>
                </div>

                {/* Sidebar Toggle */}
                <button 
                    onClick={() => setSidebarOpen(!isSidebarOpen)}
                    className="absolute -right-4 top-20 w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 shadow-md hover:text-primary-600 transition-colors"
                >
                    {isSidebarOpen ? <X size={14} /> : <Menu size={14} />}
                </button>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Navbar */}
                <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-40">
                    <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-xl w-full max-w-md">
                        <Search size={18} className="text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Search products, orders..." 
                            className="bg-transparent border-none outline-none w-full text-sm"
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-slate-200"></div>
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900">Administrator</p>
                                <p className="text-xs text-slate-500">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center font-bold">
                                AD
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
