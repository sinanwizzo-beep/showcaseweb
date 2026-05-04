import React, { useState, useEffect } from 'react';
import { settingsAPI, SERVER_URL } from '../../services/api';
import { toast } from 'react-toastify';
import { Save, Upload, Building2, Globe, Mail, Phone, MapPin } from 'lucide-react';

const Settings = () => {
    const [settings, setSettings] = useState({
        companyName: '',
        tagline: '',
        heroTitle: '',
        heroSubtitle: '',
        contactEmail: '',
        contactPhone: '',
        address: '',
        logo: ''
    });
    const [logoFile, setLogoFile] = useState(null);
    const [preview, setPreview] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await settingsAPI.get();
                setSettings(data);
                if (data.logo) setPreview(`${SERVER_URL}${data.logo}`);
            } catch (error) {
                toast.error('Failed to load settings');
            } finally {
                setFetching(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e) => {
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handleLogoChange = (e) => {
        if (e.target.files[0]) {
            setLogoFile(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        Object.keys(settings).forEach(key => {
            if (key !== 'logo') formData.append(key, settings[key]);
        });
        if (logoFile) formData.append('logo', logoFile);

        try {
            await settingsAPI.update(formData);
            toast.success('Settings updated successfully!');
        } catch (error) {
            toast.error('Failed to update settings');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="animate-pulse space-y-8">...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Site Settings</h1>
                <p className="text-slate-500 mt-1">Configure your company branding and public website content.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Branding */}
                    <div className="md:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                            <h3 className="font-bold text-slate-900 mb-4">Company Logo</h3>
                            <div className="relative w-32 h-32 mx-auto mb-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 overflow-hidden flex items-center justify-center">
                                {preview ? (
                                    <img src={preview} alt="Logo Preview" className="w-full h-full object-contain p-2" />
                                ) : (
                                    <Building2 size={48} className="text-slate-300" />
                                ) }
                            </div>
                            <label className="cursor-pointer inline-flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-primary-700">
                                <Upload size={16} /> Change Logo
                                <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
                            </label>
                        </div>
                    </div>

                    {/* Content Form */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                            <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-2">
                                <Globe size={18} /> Public Branding
                            </h3>
                            
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Company Name</label>
                                <input 
                                    type="text" name="companyName" value={settings.companyName} onChange={handleChange}
                                    className="input-field" placeholder="Wizzo Tech Solutions"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Site Tagline</label>
                                <input 
                                    type="text" name="tagline" value={settings.tagline} onChange={handleChange}
                                    className="input-field" placeholder="Innovating the future, today."
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-6 border-t border-slate-50 pt-6">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hero Section</h4>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Hero Main Title</label>
                                    <input 
                                        type="text" name="heroTitle" value={settings.heroTitle} onChange={handleChange}
                                        className="input-field"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Hero Subtitle</label>
                                    <textarea 
                                        name="heroSubtitle" value={settings.heroSubtitle} onChange={handleChange}
                                        className="input-field min-h-[100px]"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                            <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-2">
                                <Mail size={18} /> Contact Information
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Email Address</label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input 
                                            type="email" name="contactEmail" value={settings.contactEmail} onChange={handleChange}
                                            className="input-field pl-10"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                                    <div className="relative">
                                        <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input 
                                            type="text" name="contactPhone" value={settings.contactPhone} onChange={handleChange}
                                            className="input-field pl-10"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Office Address</label>
                                <div className="relative">
                                    <MapPin size={16} className="absolute left-3 top-3 text-slate-400" />
                                    <textarea 
                                        name="address" value={settings.address} onChange={handleChange}
                                        className="input-field pl-10 min-h-[80px]"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="btn-primary flex items-center gap-2 px-12"
                            >
                                <Save size={20} />
                                {loading ? 'Updating...' : 'Save All Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Settings;
