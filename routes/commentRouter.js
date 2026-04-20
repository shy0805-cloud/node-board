const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

// 댓글 작성
router.post('/write/:boardId', commentController.createComment);

router.post('/delete', commentController.deleteComment);

module.exports = router;