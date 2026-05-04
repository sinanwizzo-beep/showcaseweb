import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Admin Pages
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/Dashboard';
import ProductManagement from './admin/pages/ProductManagement';
import AddProduct from './admin/pages/AddProduct';
import EditProduct from './admin/pages/EditProduct';
import Settings from './admin/pages/Settings';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './public/pages/Home';
import ProductList from './public/pages/ProductList';
import ProductDetail from './public/pages/ProductDetail';
import About from './public/pages/About';
import Contact from './public/pages/Contact';
import PublicLayout from './layouts/PublicLayout';

const ProtectedRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem('adminToken');
    return isAuthenticated ? children : <Navigate to="/admin/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
                <Route path="/products" element={<PublicLayout><ProductList /></PublicLayout>} />
                <Route path="/products/:id" element={<PublicLayout><ProductDetail /></PublicLayout>} />
                <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
                <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

                {/* Admin Auth */}
                <Route path="/admin/login" element={<AdminLogin />} />

                {/* Admin Protected Routes */}
                <Route path="/admin" element={
                    <ProtectedRoute>
                        <AdminLayout />
                    </ProtectedRoute>
                }>
                    <Route index element={<AdminDashboard />} />
                    <Route path="products" element={<ProductManagement />} />
                    <Route path="products/add" element={<AddProduct />} />
                    <Route path="products/edit/:id" element={<EditProduct />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Routes>
            <ToastContainer position="bottom-right" theme="colored" />
        </Router>
    );
}

export default App;
