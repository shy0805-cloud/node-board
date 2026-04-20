const Comment = require('../models/Comment');

const createComment = async ({content, author, board}) => {
    try {
        const newComment = new Comment({
            content,
            author,
            board
        });
        await newComment.save();
    } catch (error) {
        console.error(error);
    }
}

const getCommentByBoardId = async (boardId) => {
    const comments = await Comment.find({board : boardId})
                                  .populate('author', 'name')
                                  .sort({createdAt : -1});
    return comments;
}

const deleteComment = async (commentId) => {
   await Comment.findByIdAndDelete(commentId);
}
module.exports = {createComment, getCommentByBoardId, deleteComment};