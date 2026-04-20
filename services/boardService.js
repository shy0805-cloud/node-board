const Board = require('../models/Board');


// 게시글 DB에 저장
async function createBoard({title, content, author, category, boardImage}) {
    const board = boardImage ? boardImage.filename : '이미지 없음';
    const newBoard = new Board({
        title, content, author, category, board : boardImage
    });
    await newBoard.save();
}
// DB에서 카테고리 매개변수와 일치하는 모든 게시글 조회
async function getBoardByCategory(category, page){
    const limit = 10;
    const skip = (page - 1) * limit;
    const totalBoards = await Board.countDocuments({category : category});
    //게시글 개수
    const totalPages = Math.ceil(totalBoards/limit); // 전체 페이지 수(올림 처리)
    const boards = await Board.find({category : category})
                              .populate('author', 'name')
                              .sort({createdAt : -1}) //최신 게시글 정렬
                              .skip(skip)
                              .limit(limit);

    return {boards, totalPages, currentPage : page};
}

async function getBoardById(id){
    const board = await Board.findById(id)
                              .populate('author', 'name' );
    return board;
}

async function updateBoard(boardId, {title, content}){
    const board = await Board.findById(boardId);
    if(!board) {
        throw new Error('해당 게시글을 찾을 수 없습니다.');
    }
    board.title = title;
    board.content = content;
    await board.save();
}
async function deletePost(boardId) {
    const deleteId = await Board.findById(boardId);
    if(!deleteId){
        throw new Error('해당 게시글을 찾을 수 없습니다.');
    }
    await Board.findByIdAndDelete(deleteId.id);
}

//카테고리와 상관없이 최신글 6개 가져오기
async function getMainBoards(){
    const mainBoard = await Board.find({})
                                .populate('author', 'name')
                                .sort({createdAt : -1})
                                .limit(6);
    return mainBoard;
}
module.exports = {createBoard, getBoardByCategory, getBoardById, updateBoard, deletePost, getMainBoards}; 