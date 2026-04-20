const express = require('express');
const router = express.Router();
const Board = require('../models/Board');
const boardController = require('../controllers/boardController');
const commentController = require('../controllers/commentController');
const {uploadBoard} = require('../config/upload');

//게시글 작성 페이지
router.get('/write', boardController.getWrite);

//게시글 작성 처리
router.post('/write', uploadBoard.single('imageFile'), boardController.postWrite);

//게시글 목록 페이지
router.get('/list/:category', boardController.getList);

//게시글 정보 페이지
router.get('/info/:id', boardController.getInfo);

//게시글 수정 페이지
router.get('/modify/:id', boardController.getModify);

//게시글 수정 처리
router.post('/modify/:id', boardController.postModify);

//게시글 삭제 페이지
router.get('/delete/:id', boardController.getDelete);

//게시글 삭제 처리
router.post('/delete/:id', boardController.postDelete);

router.post('/:id/comment', commentController.createComment);
module.exports = router;