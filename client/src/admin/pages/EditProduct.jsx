import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { productAPI } from '../../services/api';
import { toast } from 'react-toastify';

const EditProduct = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await productAPI.getById(id);
                setProduct({
                    ...data,
                    existingImages: data.images,
                    existingVideo: data.video
                });
            } catch (error) {
                toast.error('Failed to load product details');
                navigate('/admin/products');
            } finally {
                setFetching(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleSubmit = async (formData) => {
        setLoading(true);
        try {
            await productAPI.update(id, formData);
            toast.success('Product updated successfully!');
            navigate('/admin/products');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error updating product');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
    );

    return (
        <ProductForm 
            title="Edit Product"
            initialData={product}
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
};

export default EditProduct;
