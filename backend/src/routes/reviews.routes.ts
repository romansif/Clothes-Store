import express from "express";
import { authMiddleware, roleMiddleware } from "#middleware/auth.middleware.ts";
import { reviewsController } from "#controllers/reviews.controller.ts";
import { reviewUpload } from "#middleware/multer.uploads.ts";
import { validation } from "#middleware/validation.ts";

const router = express.Router();

router.get('/reviews', reviewsController.getReviews);

router.get('/reviews/mine', authMiddleware, reviewsController.getMyReviewedProducts);

router.get('/reviews/:productId/:filter', reviewsController.getFilteredReviews);

router.post('/reviews', authMiddleware, roleMiddleware('Buyer'), reviewUpload.array('images', 4),
    reviewsController.reviewParse, validation.createReviewValidation, validation.handleValidationErrors,
    reviewsController.createReview);

export default router;88888