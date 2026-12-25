import express from "express";
import { authMiddleware } from "#middleware/auth.middleware.ts";
import { messageUpload } from "#middleware/multer.uploads.ts";
import { conversationController } from "#controllers/conversation.controller.ts";

const router = express.Router();

router.get('/conversation', authMiddleware, conversationController.getConversations);

router.get('/conversation/filtered/:filter', authMiddleware, conversationController.getFilteredConversations);
// строго выше '/conversations/:id', иначе "unread-count" примется за id
router.get('/conversations/unread-count', authMiddleware, conversationController.getUnreadCount);

router.post('/conversations', authMiddleware, conversationController.createConversation);

router.get('/conversations/:id', authMiddleware, conversationController.getConversation);

router.get('/conversations/:id/messages', authMiddleware, conversationController.getMessages);

router.post('/conversations/:id/messages', authMiddleware, messageUpload.array('images', 5),
    conversationController.sendMessage);

router.patch('/conversations/:id/read', authMiddleware, conversationController.markRead);

export default router;