import express from 'express';
import { contactController } from '#controllers/contact.controller.ts';
import { validation } from "#middleware/validation";

const router = express.Router();

router.post('/contact', validation.sendMailValidation, validation.handleValidationErrors,
    contactController.send);

export default router;