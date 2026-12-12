import * as messageRepo from '../repository/message.repository.js';
import * as identityRequestRepo from '../repository/identityRequest.repository.js';
import * as userRepo from '../../user/repository/user.repository.js';
import { userNotExist } from '../../user/errors.js';
import {
    cannotMessageSelf,
    messageNotExist,
    notMessageReceiver,
} from '../errors.js';
import { sameId } from '../utils/objectId.js';

const formatMessage = (message) => {
    return {
        _id: message._id,
        content: message.content,
        receiver: message.receiver,
        createdAt: message.createdAt,
        updatedAt: message.updatedAt,
    };
};

export async function sendMessage(senderId, receiverId, content) {
    if (sameId(receiverId, senderId)) {
        throw cannotMessageSelf;
    }

    const user = await userRepo.findUserById(receiverId);
    if (!user) {
        throw userNotExist;
    }

    const createdMessage = await messageRepo.createMessage(content, receiverId, senderId);
    return formatMessage(createdMessage);
}

export async function getUserMessages(receiverId) {
    const messages = await messageRepo.getMessagesByReceiver(receiverId);
    return messages.map((message) => ({
        _id: message._id,
        content: message.content,
        receiver: message.receiver,
        createdAt: message.createdAt,
        updatedAt: message.updatedAt,
    }));
}

export async function deleteMessage(messageId, userId) {
    const message = await messageRepo.getMessageById(messageId);

    if (!message) throw messageNotExist;
    if (!sameId(message.receiver, userId)) throw notMessageReceiver;
    if (message.isDeleted) throw messageNotExist;

    const deletedMessage = await messageRepo.softDeleteMessage(messageId);
    if (!deletedMessage) throw messageNotExist;

    return deletedMessage;
}

export async function getAllMessages(userId) {
    const messages = await messageRepo.getAllMessages(userId);
    const acceptedRequests = await identityRequestRepo.findAcceptedRequestsByRequester(userId);

    const revealedSenders = new Map(
        acceptedRequests
            .filter((request) => request.sender)
            .map((request) => [String(request.message), request.sender])
    );

    return messages.map((message) => {
        const sender = revealedSenders.get(String(message._id)) || null;

        return {
            _id: message._id,
            content: message.content,
            receiver: message.receiver,
            sender,
            senderRevealed: Boolean(sender),
            createdAt: message.createdAt,
            updatedAt: message.updatedAt,
        };
    });
}
