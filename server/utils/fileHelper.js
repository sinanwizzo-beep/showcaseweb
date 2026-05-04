const fs = require('fs/promises');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, '../data/products.json');
const SETTINGS_FILE = path.join(__dirname, '../data/settings.json');

const readJSON = async (filePath) => {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading ${filePath}:`, error);
        return [];
    }
};

const writeJSON = async (filePath, data) => {
    try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error(`Error writing ${filePath}:`, error);
        return false;
    }
};

module.exports = {
    readJSON,
    writeJSON,
    PRODUCTS_FILE,
    SETTINGS_FILE
};
