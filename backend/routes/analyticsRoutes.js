import express from 'express';
import { generateReport, getReports } from '../controllers/analyticsController.js';

const router = express.Router();

router.post('/generate-report', generateReport);
router.get('/reports', getReports);

export default router;
