const axios = require('axios');
const https = require('https');

const agent = new https.Agent({  
    rejectUnauthorized: false
});

async function sendAuthRequest(u_id, roll) {
    try {
        const response = await axios.post('https://localhost:442/iam', {
            u_id: u_id,
            roll: roll

        }, { httpsAgent: agent });
        console.log(response.data);

        return true
    } catch (error) {
        console.error('User Authentication failed:', error.response?.data || error.message);

        return false
    }
}


module.exports = sendAuthRequest;
