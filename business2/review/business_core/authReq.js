const axios = require('axios');
const https = require('https');

const agent = new https.Agent({  
    rejectUnauthorized: false
});

async function sendAuthRequest() {
    try {
        const response = await axios.post('https://localhost:442/business-core/new-business', {
            business_name: "NEW4 Business",
            business_owner: "NEW4 Johnson",
            business_address: "NEW4 123 Elm Street, Suite 500, Downtown District, Springfield, IL 62704, USA",
            descriptions: "NEW4 Specialized in educational books and academic materials with a wide selection across various disciplines.",
            business_phone_contact: "09221118888",
            business_instagram: "NEW4.books",
            business_x: "NEW4_x",
            city_id: 7,
            categories: [5,2,7]

        }, { httpsAgent: agent });
        console.log(response.data);
    } catch (error) {
        console.error('Request failed:', error.response?.data || error.message);
    }
}

async function getData() {
    try {
        const response = await axios.get('https://localhost:443/comment-core/business-page-interactions?business_id=38', { httpsAgent: agent });
        console.log('Response:', response.data);
    } catch (error) {
        console.error('Request failed:', error.response?.data || error.message);
    }
}

async function checkAuth2(token) {
    try {
        const response = await axios.get('https://localhost:442/business-core/businesses-list', {
            headers: { Authorization: `Bearer ${token}` },
            httpsAgent: agent
        });
        return response.data; // مثلاً userId یا اطلاعات یوزر
    } catch (err) {
        //console.error('Request failed:', error.response?.data || error.message);
        throw new Error('Unauthorized');
    }
}


module.exports = {sendAuthRequest, getData, checkAuth2};
