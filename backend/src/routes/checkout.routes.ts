import express from "express";
import { authMiddleware } from "#middleware/auth.middleware.ts";
import { checkoutController } from "#controllers/checkout.controller.ts";

const router = express.Router();

router.get('/checkout/test-cards', authMiddleware, checkoutController.getTestCards);
router.post('/checkout/pay', authMiddleware, checkoutController.pay);
router.get('/checkout/transactions/:id', authMiddleware, checkoutController.getTransaction);
router.post('/checkout/transactions/:id/confirm', authMiddleware, checkoutController.confirm);
router.post('/checkout/transactions/:id/resend', authMiddleware, checkoutController.resend);
router.post('/checkout/transactions/:id/qr-confirm', authMiddleware, checkoutController.confirmQr);
router.get('/checkout/receipt/:orderId', authMiddleware, checkoutController.getReceipt);

export default router;
