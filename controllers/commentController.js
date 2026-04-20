const commentService = require('../services/commentService');

const createComment = async (req, res) => {
    try {
        if(!req.isAuthenticated()){
            return res.redirect('/user/login');
        }
        const {content} = req.body; // 댓글 내용
        const author = req.user.id; // 댓글 작성자(로그인한 회원)
        const board = req.params.boardId;
        await commentService.createComment({content, author, board});
        res.redirect(`/board/info/${board}`);
    } catch (error) {
        console.error(error);
    }
};

const deleteComment = async (req, res) => {
    try {
        const {commentId, boardId} = req.body;
        await commentService.deleteComment(commentId);
        res.redirect(`/board/info/${boardId}`);
    } catch (error) {
        console.error(error);
    }
}
module.exports = {createComment, deleteComment};