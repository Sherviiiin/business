const { getChannel } = require('../../4frameworks/messageBroker/rabbitConnection');

function typeQueue(type_queue, data) {
    const channel = getChannel();
    if (!channel) throw new Error('RabbitMQ channel not initialized');
    
    channel.sendToQueue(type_queue, Buffer.from(JSON.stringify(data)));
}

function publishCommentMessage(data) {
    typeQueue('comment_queue', data)
}
function publishRateMessage(data) {
    typeQueue('rate_queue', data)
}
function publishViewMessage(data) {
    typeQueue('view_queue', data)
}
function publishSaveMessage(data) {
    typeQueue('save_queue', data)
}

module.exports = {
    publishCommentMessage,
    publishRateMessage,
    publishViewMessage,
    publishSaveMessage
};
