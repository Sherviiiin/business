const amqp = require('amqplib');
const messageController = require('../../3adapters/messageImports.js');

const rabbitUrl = 'amqp://rabbitmq:5672';

async function connectAndConsume() {
  let connected = false;
    let conn, channel;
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

    channel.consume('comment_queue', async (msg) => {
        const data = JSON.parse(msg.content.toString());

        try {
            const result = await messageController.changeComment(data);
            
            if (result == true){
                channel.ack(msg);
            } else {
                console.log("Add Comment count failed")
            }
        } catch (err){
            console.error("Error processing comment_queue", err.message)
        }
    });
    channel.consume('rate_queue', async (msg) => {
        const data = JSON.parse(msg.content.toString());

        try {
            const result = await messageController.changeRate(data);
            
            if (result == true){
                channel.ack(msg);
            } else {
                console.log("Add Rate count failed")
            }
        } catch (err){
            console.error("Error processing rate_queue", err.message)
        }
    });
    channel.consume('view_queue', async (msg) => {
        const data = JSON.parse(msg.content.toString());

        try {
            const result = await messageController.changeView(data);
            
            if (result == true){
                channel.ack(msg);
            } else {
                console.log("Add View count failed")
            }
        } catch (err){
            console.error("Error processing view_queue", err.message)
        }
    });
    channel.consume('save_queue', async (msg) => {
        const data = JSON.parse(msg.content.toString());

        try {
            const result = await messageController.changeSave(data);
            
            if (result == true){
                channel.ack(msg);
            } else {
                console.log("Add Save count failed")
            }
        } catch (err){
            console.error("Error processing save_queue", err.message)
        }
    });

    console.log('Consumer waiting for messages...');
}

module.exports = { connectAndConsume };
