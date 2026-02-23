const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/chat', authMiddleware, aiController.chatWithAI);
router.post('/quiz', authMiddleware, aiController.generateQuiz);
router.post('/roadmap', authMiddleware, aiController.generateRoadmap);

module.exports = router;
