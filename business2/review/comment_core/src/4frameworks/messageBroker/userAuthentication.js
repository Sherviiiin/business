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
    } catch (error) {
        console.error('Request failed:', error.response?.data || error.message);
    }
}


module.exports = sendAuthRequest;
