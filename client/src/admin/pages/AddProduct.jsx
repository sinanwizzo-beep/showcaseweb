import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { productAPI } from '../../services/api';
import { toast } from 'react-toastify';

const AddProduct = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (formData) => {
        setLoading(true);
        try {
            await productAPI.add(formData);
            toast.success('Product added successfully!');
            navigate('/admin/products');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error adding product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProductForm 
            title="Create New Product"
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
};

export default AddProduct;
