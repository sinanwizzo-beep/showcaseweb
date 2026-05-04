const { readJSON, writeJSON, PRODUCTS_FILE } = require('../utils/fileHelper');
const fs = require('fs/promises');
const path = require('path');

// Get all products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await readJSON(PRODUCTS_FILE);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products' });
    }
};

// Get single product by ID
exports.getProductById = async (req, res) => {
    try {
        const products = await readJSON(PRODUCTS_FILE);
        const product = products.find(p => p.id === parseInt(req.params.id));
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product' });
    }
};

// Add new product
exports.addProduct = async (req, res) => {
    try {
        const products = await readJSON(PRODUCTS_FILE);

        const {
            name, shortDescription, fullDescription,
            category, videoUrls, features, featured
        } = req.body;

        const images = req.files['images'] ? req.files['images'].map(f => `/uploads/images/${f.filename}`) : [];

        const newProduct = {
            id: Date.now(),
            name,
            shortDescription,
            fullDescription,
            category,
            images,
            videoUrls: typeof videoUrls === 'string' ? JSON.parse(videoUrls) : videoUrls || [],
            features: typeof features === 'string' ? JSON.parse(features) : features || [],
            featured: featured === 'true' || featured === true,
            createdAt: new Date().toISOString().split('T')[0]
        };

        products.push(newProduct);
        await writeJSON(PRODUCTS_FILE, products);

        res.status(201).json({ message: 'Product added successfully', product: newProduct });
    } catch (error) {
        console.error('Add Product Error:', error);
        res.status(500).json({ message: 'Error adding product', error: error.message });
    }
};

// Update product
exports.updateProduct = async (req, res) => {
    try {
        const products = await readJSON(PRODUCTS_FILE);
        const index = products.findIndex(p => p.id === parseInt(req.params.id));

        if (index === -1) return res.status(404).json({ message: 'Product not found' });

        const {
            name, shortDescription, fullDescription,
            category, videoUrls, features, featured,
            existingImages
        } = req.body;

        let images = existingImages ? (typeof existingImages === 'string' ? JSON.parse(existingImages) : existingImages) : [];
        if (req.files['images']) {
            const newImages = req.files['images'].map(f => `/uploads/images/${f.filename}`);
            images = [...images, ...newImages];
        }

        products[index] = {
            ...products[index],
            name,
            shortDescription,
            fullDescription,
            category,
            images,
            videoUrls: typeof videoUrls === 'string' ? JSON.parse(videoUrls) : videoUrls || [],
            features: typeof features === 'string' ? JSON.parse(features) : features || [],
            featured: featured === 'true' || featured === true,
            updatedAt: new Date().toISOString().split('T')[0]
        };

        await writeJSON(PRODUCTS_FILE, products);
        res.json({ message: 'Product updated successfully', product: products[index] });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};

// Delete product
exports.deleteProduct = async (req, res) => {
    try {
        let products = await readJSON(PRODUCTS_FILE);
        const product = products.find(p => p.id === parseInt(req.params.id));

        if (!product) return res.status(404).json({ message: 'Product not found' });

        // Optionally delete files from disk
        const deleteFile = async (filePath) => {
            try {
                const fullPath = path.join(__dirname, '..', filePath);
                await fs.unlink(fullPath);
            } catch (err) {
                console.error(`Could not delete file: ${filePath}`);
            }
        };

        for (const img of product.images) {
            await deleteFile(img);
        }
        if (product.video) {
            await deleteFile(product.video);
        }

        products = products.filter(p => p.id !== parseInt(req.params.id));
        await writeJSON(PRODUCTS_FILE, products);

        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product' });
    }
};
