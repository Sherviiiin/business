// src/5services/JWTService.js
const jwt = require('jsonwebtoken');

class JWTService {
    constructor(secret) {
        this.secret = secret;
    }

    generateToken(payload) {
        return jwt.sign(payload, this.secret, { expiresIn: '1h' });
    }

    verifyToken(token) {
        try {
            return jwt.verify(token, this.secret);
        } catch (err) {
            throw new Error("Invalid or expired token");
        }
    }
}

module.exports = JWTService;
