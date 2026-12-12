import { ConversationMessage } from '../model/conversationMessage.model.js';

export const createConversationMessage = async (messageData) => {
    return await ConversationMessage.create(messageData);
};

export const findConversationMessages = async (conversationId) => {
    return await ConversationMessage.find({
        conversation: conversationId,
        isDeleted: false,
    })
        .sort({ createdAt: 1 })
        .populate('sender', 'name profilePic')
        .lean();
};
