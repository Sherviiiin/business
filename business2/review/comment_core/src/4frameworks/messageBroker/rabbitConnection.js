const amqp = require('amqplib');

const rabbitUrl = 'amqp://rabbitmq:5672';

let channel;

async function connectRabbit() {
 let connected = false;
    let conn;
    while (!connected) {
        try {
            conn = await amqp.connect(rabbitUrl);
            channel = await conn.createChannel();
            connected = true;
            console.log('RabbitMQ connection established!');
        } catch (err) {
            console.error('RabbitMQ not ready. Retrying in 3s...');
            await new Promise(r => setTimeout(r, 3000));
        }
    }
    
    await channel.assertQueue('comment_queue', { durable: true });
    await channel.assertQueue('rate_queue',    { durable: true });
    await channel.assertQueue('view_queue',    { durable: true });
    await channel.assertQueue('save_queue',    { durable: true });
}

function getChannel() {
    return channel;
}

module.exports = { connectRabbit, getChannel };
