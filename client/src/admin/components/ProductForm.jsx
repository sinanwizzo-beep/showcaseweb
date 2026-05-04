import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    X,
    Upload,
    Plus,
    Trash2,
    Video,
    Link as LinkIcon,
    Image as ImageIcon,
    Save,
    ChevronLeft,
    Play
} from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { SERVER_URL } from '../../services/api';

const ProductForm = ({ initialData, onSubmit, loading, title }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        shortDescription: '',
        fullDescription: '',
        category: '',
        videoUrls: [''],
        featured: false,
        features: [''],
        ...initialData
    });

    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState(initialData?.images?.map(img => `${SERVER_URL}${img}`) || []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFeatureChange = (index, value) => {
        const newFeatures = [...formData.features];
        newFeatures[index] = value;
        setFormData(prev => ({ ...prev, features: newFeatures }));
    };

    const addFeature = () => setFormData(prev => ({ ...prev, features: [...prev.features, ''] }));
    const removeFeature = (index) => setFormData(prev => ({ ...prev, features: prev.features.filter((_, i) => i !== index) }));

    const handleVideoUrlChange = (index, value) => {
        const newUrls = [...formData.videoUrls];
        newUrls[index] = value;
        setFormData(prev => ({ ...prev, videoUrls: newUrls }));
    };

    const addVideoUrl = () => {
        if (formData.videoUrls.length < 5) {
            setFormData(prev => ({ ...prev, videoUrls: [...prev.videoUrls, ''] }));
        } else {
            toast.warning('Maximum 5 videos allowed');
        }
    };

    const removeVideoUrl = (index) => {
        setFormData(prev => ({ ...prev, videoUrls: prev.videoUrls.filter((_, i) => i !== index) }));
    };

    const validateYouTubeUrl = (url) => {
        if (!url) return true;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11;
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setImages(prev => [...prev, ...files]);

        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviews(prev => [...prev, ...newPreviews]);
    };

    const removeImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== (index - (initialData?.images?.length || 0))));
        setPreviews(prev => prev.filter((_, i) => i !== index));

        if (initialData?.images && index < initialData.images.length) {
            const updatedExistingImages = initialData.images.filter((_, i) => i !== index);
            setFormData(prev => ({ ...prev, existingImages: updatedExistingImages }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate all YouTube URLs
        const validUrls = formData.videoUrls.filter(url => url.trim() !== '');
        const allValid = validUrls.every(url => validateYouTubeUrl(url));

        if (!allValid) {
            return toast.error('Please enter valid YouTube URLs');
        }

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (key === 'features') {
                data.append(key, JSON.stringify(formData.features.filter(f => f.trim() !== '')));
            } else if (key === 'videoUrls') {
                data.append(key, JSON.stringify(validUrls));
            } else if (key === 'existingImages') {
                data.append(key, JSON.stringify(formData.existingImages));
            } else {
                data.append(key, formData[key]);
            }
        });

        images.forEach(img => data.append('images', img));
        onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/products')}
                        className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary flex items-center gap-2"
                >
                    <Save size={20} />
                    {loading ? 'Saving...' : 'Save Product'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Basic Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-4">General Information</h3>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Product Name</label>
                            <input
                                type="text" name="name" value={formData.name} onChange={handleChange} required
                                className="input-field" placeholder="e.g. Premium Wireless Headphones"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Category</label>
                                <select
                                    name="category" value={formData.category} onChange={handleChange} required
                                    className="input-field"
                                >
                                    <option value="">Select Category</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Fashion">Fashion</option>
                                    <option value="Home & Living">Home & Living</option>
                                    <option value="Accessories">Accessories</option>
                                </select>
                            </div>
                            <div className="space-y-2 flex flex-col justify-end">
                                <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
                                    <input
                                        type="checkbox" name="featured" checked={formData.featured} onChange={handleChange}
                                        className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <span className="text-sm font-semibold text-slate-700">Featured Product</span>
                                </label>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Short Description</label>
                            <input
                                type="text" name="shortDescription" value={formData.shortDescription} onChange={handleChange} required
                                className="input-field" placeholder="Brief tagline for the product..."
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Full Description</label>
                            <textarea
                                name="fullDescription" value={formData.fullDescription} onChange={handleChange} required
                                className="input-field min-h-[200px]" placeholder="Detailed product specifications, story, and details..."
                            />
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-4">Key Features</h3>
                        <div className="space-y-3">
                            {formData.features.map((feature, idx) => (
                                <div key={idx} className="flex gap-2">
                                    <input
                                        type="text" value={feature} onChange={(e) => handleFeatureChange(idx, e.target.value)}
                                        className="input-field" placeholder={`Feature #${idx + 1}`}
                                    />
                                    <button
                                        type="button" onClick={() => removeFeature(idx)}
                                        className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button" onClick={addFeature}
                                className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-bold hover:border-primary-500 hover:text-primary-600 transition-all flex items-center justify-center gap-2"
                            >
                                <Plus size={20} /> Add Feature
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Media */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-2">
                            <ImageIcon size={18} /> Product Images
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                            {previews.map((preview, idx) => (
                                <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                                    <img src={preview} alt="" className="w-full h-full object-cover" />
                                    <button
                                        type="button" onClick={() => removeImage(idx)}
                                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                            <label className="aspect-square border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary-500 hover:bg-primary-50/30 transition-all text-slate-400 hover:text-primary-600">
                                <Upload size={24} />
                                <span className="text-xs font-bold">Upload</span>
                                <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
                            </label>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                <Video size={18} /> YouTube Gallery
                            </h3>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Max 5</span>
                        </div>

                        <div className="space-y-4">
                            {formData.videoUrls.map((url, idx) => (
                                <div key={idx} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Video #{idx + 1}</label>
                                        {formData.videoUrls.length > 1 && (
                                            <button 
                                                type="button" 
                                                onClick={() => removeVideoUrl(idx)}
                                                className="text-red-500 hover:text-red-600 transition-colors"
                                            >
                                                <X size={14} />
                                            </button>
                                        )}
                                    </div>
                                    <div className="relative">
                                        <LinkIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="url"
                                            value={url}
                                            onChange={(e) => handleVideoUrlChange(idx, e.target.value)}
                                            className={`input-field pl-10 text-sm ${url && !validateYouTubeUrl(url) ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : ''}`}
                                            placeholder="https://youtube.com/watch?v=..."
                                        />
                                    </div>
                                    {url && !validateYouTubeUrl(url) && (
                                        <p className="text-[10px] text-red-500 font-medium">Invalid YouTube URL</p>
                                    )}
                                </div>
                            ))}

                            {formData.videoUrls.length < 5 && (
                                <button
                                    type="button"
                                    onClick={addVideoUrl}
                                    className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-bold hover:border-primary-500 hover:text-primary-600 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus size={18} /> Add Another Video
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default ProductForm;
