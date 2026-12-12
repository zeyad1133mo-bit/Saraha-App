import { Router } from 'express';
import * as messageController from './controller/message.controller.js';
import { guard } from '../../lib/auth/guard.js';

const messageRouter = Router();

messageRouter.post('/', guard, messageController.sendMessage);
messageRouter.post('/public', guard, messageController.sendMessage);

messageRouter.get('/', guard, messageController.getAllMessages);

messageRouter.post('/:messageId/identity-requests', guard, messageController.createIdentityRequest);

messageRouter.get('/identity-requests', guard, messageController.getSenderRequests);
messageRouter.get('/identity-requests/:requestId', guard, messageController.getIdentityRequest);
messageRouter.patch('/identity-requests/:requestId', guard, messageController.decideIdentityRequest);
messageRouter.post('/identity-requests/:requestId/conversation', guard, messageController.createConversation);

messageRouter.post('/conversations/:conversationId/messages', guard, messageController.sendConversationMessage);
messageRouter.get('/conversations/:conversationId/messages', guard, messageController.getConversationMessages);

messageRouter.delete('/:messageId', guard, messageController.deleteMessage);

export default messageRouter;
