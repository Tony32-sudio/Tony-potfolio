const express = require('express');
const path = require('path');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;
const API_PORT = 3000;
const API_HOST = 'tonys-potfolio.onrender.com';

// Proxy API requests to backend server
app.use('/api', (req, res) => {
    const options = {
        hostname: API_HOST,
        port: API_PORT,
        path: `/api${req.path}`,
        method: req.method,
        headers: {
            ...req.headers,
            host: `${API_HOST}:${API_PORT}`
        }
    };

    // Add auth token if present
    const authHeader = req.headers.authorization;
    if (authHeader) {
        options.headers.authorization = authHeader;
    }

    const proxyReq = https.request(options, (proxyRes) => {
        let data = '';
        
        proxyRes.on('data', (chunk) => {
            data += chunk;
        });
        
        proxyRes.on('end', () => {
            res.status(proxyRes.statusCode);
            Object.keys(proxyRes.headers).forEach(key => {
                if (key !== 'transfer-encoding') {
                    res.setHeader(key, proxyRes.headers[key]);
                }
            });
            res.send(data);
        });
    });

    proxyReq.on('error', (error) => {
        res.status(500).json({ message: 'Proxy error: ' + error.message });
    });

    if (req.body) {
        proxyReq.write(JSON.stringify(req.body));
    }
    
    proxyReq.end();
});

// Serve static files from the client directory
app.use(express.static(path.join(__dirname)));

// Serve index.html for the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve admin routes
app.get('/admin/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin', 'login.html'));
});

app.get('/admin/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin', 'dashboard.html'));
});

app.get('/admin/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin', 'register.html'));
});

app.listen(PORT, () => {
    console.log(`Static server running at https://localhost:${PORT}`);
    console.log(`API requests proxied to https://localhost:${API_PORT}`);
});
