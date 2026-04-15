const express = require('express');
const app = express();
const PORT = 3000;

// Endpoint 1: Root
app.get('/', (req, res) => {
    res.status(200).json({
        "message": "API is running"
    });
});

// Endpoint 2: Health
app.get('/health', (req, res) => {
    res.status(200).json({
        "message": "healthy"
    });
});

// Endpoint 3: Me (Update with your actual email and github link!)
app.get('/me', (req, res) => {
    res.status(200).json({
        "name": "Ajibola Anjorin",
        "email": "ajibolajr7@gmail.com",
        "github": "https://github.com/Aj-Bot-247"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Kitchen is open! API is running on http://localhost:${PORT}`);
});