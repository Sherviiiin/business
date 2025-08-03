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
        //const tokenPayload = {
        //  "sub": "f3d40757-d666-44b9-9f08-3d0030e213c5",
        //  "role": "user",
        //  "exp": 1711060400
        //};

        //const now = Math.floor(Date.now() / 1000);  // زمان حال به ثانیه از 1970
        //const exp = tokenPayload.exp;

        //console.log('Current time (unix):', now);
        //console.log('Token expiration time (exp):', exp);
        
        try {
            return jwt.verify(token, this.secret);
        } catch (err) {
            throw new Error(`Invalid or expired token. ${err}`);
        }
    }
}

module.exports = JWTService;
