const https = require('https')
const fs = require('fs')
const express = require('express')

const options = {
    key: fs.readFileSync('key.pem'),
    cert: fs.readFileSync('cert.pem'),
};

const app = express();

app.get('/', (req, res) => {
    res.send('Hello from comment core!');
});

const PORT = 3002;
https.createServer(options, app).listen(PORT, () => {
    console.log(`Test HTTPS server running on https://localhost:${PORT}`);
});
