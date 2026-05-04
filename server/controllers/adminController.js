// Simple hardcoded authentication
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'password123' // In a real app, use hashing
};

exports.login = (req, res) => {
    const { username, password } = req.body;

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        // In a real app, generate a JWT here
        res.json({ 
            success: true, 
            message: 'Login successful', 
            token: 'dummy-jwt-token',
            user: { username: 'admin' }
        });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
};
