import { Conversation } from '../model/conversation.model.js';

export const createConversation = async (conversationData) => {
    return await Conversation.create(conversationData);
};

export const findConversationByRequest = async (requestId) => {
    return await Conversation.findOne({ request: requestId });
};

export const findConversationById = async (conversationId) => {
    return await Conversation.findById(conversationId);
};
