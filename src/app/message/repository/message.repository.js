import { Message } from '../model/message.model.js';

export async function createMessage(content, receiver, sender) {
    return await Message.create({
        content,
        sender,
        receiver,
    });
}

export async function findMessageById(messageId) {
    return await Message.findOne({ _id: messageId, isDeleted: false });
}

export async function getMessageById(messageId) {
    return await findMessageById(messageId);
}

export async function getMessagesByReceiver(receiverId) {
    return await Message.find({ receiver: receiverId, isDeleted: false })
        .sort({ createdAt: -1 })
        .lean();
}

export async function softDeleteMessage(messageId) {
    return await Message.findByIdAndUpdate(
        messageId,
        { isDeleted: true },
        { returnDocument: 'after' }
    );
}

export async function getAllMessages(userId) {
    return await Message.find({
        receiver: userId,
        isDeleted: false,
    })
        .sort({ createdAt: -1 })
        .lean();
}
