const { readJSON, writeJSON, SETTINGS_FILE } = require('../utils/fileHelper');

exports.getSettings = async (req, res) => {
    try {
        const settings = await readJSON(SETTINGS_FILE);
        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching settings' });
    }
};

exports.updateSettings = async (req, res) => {
    try {
        const currentSettings = await readJSON(SETTINGS_FILE);
        const updatedSettings = { ...currentSettings, ...req.body };
        
        if (req.file) {
            updatedSettings.logo = `/uploads/images/${req.file.filename}`;
        }

        await writeJSON(SETTINGS_FILE, updatedSettings);
        res.json({ message: 'Settings updated successfully', settings: updatedSettings });
    } catch (error) {
        res.status(500).json({ message: 'Error updating settings' });
    }
};
