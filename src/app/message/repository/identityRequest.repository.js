import { IdentityRequest } from '../model/identityRequest.model.js';

export const createIdentityRequest = async (requestData) => {
    return await IdentityRequest.create(requestData);
};

export const findIdentityRequestByMessage = async (messageId) => {
    return await IdentityRequest.findOne({ message: messageId });
};

export const findIdentityRequestsBySender = async (senderId) => {
    return await IdentityRequest.find({ sender: senderId })
        .sort({ createdAt: -1 })
        .populate('message', 'content receiver')
        .populate('requester', 'name profilePic')
        .lean();
};

export const findIdentityRequestById = async (requestId) => {
    return await IdentityRequest.findById(requestId)
        .populate('message', 'content receiver')
        .populate('sender', 'name profilePic')
        .populate('requester', 'name profilePic');
};

export const findIdentityRequestDocumentById = async (requestId) => {
    return await IdentityRequest.findById(requestId);
};

export const findAcceptedRequestsByRequester = async (requesterId) => {
    return await IdentityRequest.find({ requester: requesterId, status: 'accepted' })
        .populate('sender', 'name profilePic')
        .lean();
};

export const decideIdentityRequest = async (requestId, senderId, status) => {
    return await IdentityRequest.findOneAndUpdate(
        {
            _id: requestId,
            sender: senderId,
            status: 'pending',
        },
        { status },
        { returnDocument: 'after' }
    );
};
