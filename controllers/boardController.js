const Board = require('../models/Board');
const boardService = require('../services/boardService');
const commentService = require('../services/commentService');

//게시글 작성 페이지
const getWrite = (req, res) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    res.render('board/write');
};

// 게시글 처리
const postWrite = async (req, res) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    const {title, content, category} = req.body;
    await boardService.createBoard({
        title,
        content,
        author: req.user.id,
        category,
        boardImage : req.file
    });
    res.redirect('/');
};

//게시글 목록 페이지
const getList = async (req, res, next) => {
    const category = req.params.category;
    const page = parseInt(req.query.page) || 1;
    try {
        const {boards, totalPages, currentPage} = await boardService.getBoardByCategory(category, page);
        res.render('board/list', {boards, totalPages, currentPage, category});
    } catch (error) {
        next(error);
    }
};

const getInfo = async (req, res) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    try {
        const boardId = req.params.id;
        const board = await boardService.getBoardById(boardId);
        const comments = await commentService.getCommentByBoardId(boardId);
        res.render('board/info', {board, comments});
    } catch (error) {
        console.error(error);
    }
};

const getModify = async (req, res) => {
   try {
     if(!req.isAuthenticated()){
         return res.redirect('/user/login');
     }
     const boardId = req.params.id;
     const board = await boardService.getBoardById(boardId);
     res.render('board/modify', {board});
   } catch (error) {
    
   }
};

const postModify = async (req, res, next) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    try {
        const boardId = req.params.id;
        const {title, content} = req.body;
        await boardService.updateBoard(boardId, {title, content});
        res.redirect(`/board/info/${boardId}`);
    } catch (error) {
        next(error);
    }
};

const getDelete = async (req, res) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    const boardId = req.params.id;
    const board = await boardService.getBoardById(boardId);
    res.render('board/delete', {board});
}

const postDelete = async (req, res) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    try {
        const boardId = req.params.id;
        await boardService.deletePost(boardId);
        res.redirect('/');
    } catch (error) {
        next(error);
    }
}

// 최신글 6개 가져오기
const getMainBoards = async (req, res, next) => {
    try {
        const mainBoards = await boardService.getMainBoards();
        res.render('index', {title : '메인페이지', mainBoards}); 
    } catch (error) {
        next(error);
    }
};
module.exports = {getWrite, postWrite, getList, getInfo, getModify, postModify, getDelete, postDelete, getMainBoards};
