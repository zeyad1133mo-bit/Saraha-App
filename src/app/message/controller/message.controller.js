import * as messageService from '../service/message.service.js';
import * as identityRequestService from '../service/identityRequest.service.js';
import * as conversationService from '../service/conversation.service.js';
import { validateBody } from '../../../lib/validation/validation.js';
import {
    sendMessageDto,
    identityRequestDecisionDto,
    conversationMessageDto,
} from '../dto/message.dto.js';

export async function sendMessage(req, res, next) {
    try {
        const data = validateBody(sendMessageDto, req.body);
        const { receiver, content } = data;
        const senderId = req.user.id || req.user._id;

        const message = await messageService.sendMessage(senderId, receiver, content);

        res.status(201).json({
            message: 'Message sent successfully',
            success: true,
            data: message,
        });
    } catch (error) {
        next(error);
    }
}

export async function getMessages(req, res, next) {
    try {
        const userId = req.user.id || req.user._id;
        const messages = await messageService.getUserMessages(userId);

        res.json({
            message: 'Messages retrieved successfully',
            success: true,
            data: messages,
        });
    } catch (error) {
        next(error);
    }
}

export async function getAllMessages(req, res, next) {
    try {
        const userId = req.user.id || req.user._id;
        const messages = await messageService.getAllMessages(userId);

        res.json({
            message: 'ok',
            success: true,
            data: messages,
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteMessage(req, res, next) {
    try {
        const { messageId } = req.params;
        const userId = req.user.id || req.user._id;

        await messageService.deleteMessage(messageId, userId);

        res.json({
            message: 'Message deleted successfully',
            success: true,
        });
    } catch (error) {
        next(error);
    }
}

export async function createIdentityRequest(req, res, next) {
    try {
        const request = await identityRequestService.createIdentityRequest(
            req.params.messageId,
            req.user.id || req.user._id
        );

        res.status(201).json({
            message: 'identity request created successfully',
            success: true,
            data: request,
        });
    } catch (error) {
        next(error);
    }
}

export async function getSenderRequests(req, res, next) {
    try {
        const requests = await identityRequestService.getSenderRequests(req.user.id || req.user._id);

        res.json({
            message: 'ok',
            success: true,
            data: requests,
        });
    } catch (error) {
        next(error);
    }
}

export async function getIdentityRequest(req, res, next) {
    try {
        const request = await identityRequestService.getIdentityRequest(
            req.params.requestId,
            req.user.id || req.user._id
        );

        res.json({
            message: 'ok',
            success: true,
            data: request,
        });
    } catch (error) {
        next(error);
    }
}

export async function decideIdentityRequest(req, res, next) {
    try {
        const data = validateBody(identityRequestDecisionDto, req.body);

        const request = await identityRequestService.decideIdentityRequest(
            req.params.requestId,
            req.user.id || req.user._id,
            data.status
        );

        res.json({
            message: 'identity request updated successfully',
            success: true,
            data: request,
        });
    } catch (error) {
        next(error);
    }
}

export async function createConversation(req, res, next) {
    try {
        const conversation = await conversationService.createConversation(
            req.params.requestId,
            req.user.id || req.user._id
        );

        res.status(201).json({
            message: 'conversation created successfully',
            success: true,
            data: conversation,
        });
    } catch (error) {
        next(error);
    }
}

export async function sendConversationMessage(req, res, next) {
    try {
        const data = validateBody(conversationMessageDto, req.body);

        const message = await conversationService.sendConversationMessage(
            req.params.conversationId,
            req.user.id || req.user._id,
            data.content
        );

        res.status(201).json({
            message: 'conversation message created successfully',
            success: true,
            data: message,
        });
    } catch (error) {
        next(error);
    }
}

export async function getConversationMessages(req, res, next) {
    try {
        const messages = await conversationService.getConversationMessages(
            req.params.conversationId,
            req.user.id || req.user._id
        );

        res.json({
            message: 'ok',
            success: true,
            data: messages,
        });
    } catch (error) {
        next(error);
    }
}
