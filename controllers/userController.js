const userService = require('../services/userService');
//# 회원 가입 페이지
const getJoin = (req, res) => {
    res.render('user/join', {errors : {}});
};

//# 회원 가입 처리
const postJoin = async (req, res, next) => {
    try {
        const {email, password, name, address} = req.body;
        await userService.createUser({email, password, name, address, uploadFile : req.file});
        console.log('회원가입 완료');
        res.redirect('/');
    } catch (error) {
        return next(error); //에러를 미들웨어에게 넘기기
    }
};

// 로그인 페이지
const getLogin = (req, res) => {

    const messages = req.session.messages || [];
    const errorMessage = messages[messages.length - 1] || null;
    req.session.messages = []; 

    res.render('user/login', {errorMessage});
};

// 로그아웃 처리
const logout = (req, res, next) => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }
        res.redirect('/user/login');
    });
};

// 마이페이지
const getInfo = async (req, res) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }// 인증되지 않은 사용자가 마이페이지 요청
    res.render('user/info');
};

// 회원 수정 페이지
const getModify = async (req, res, next) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    res.render('user/modify');
};

// 회원 수정 처리
const postModify = async (req, res, next) => {
    if(!req.isAuthenticated()){
        return res.redirect('/user/login');
    }
    //회원정보 수정
    const {password, name, address} = req.body;
    try {
        await userService.updateUser(req.user.id, {password, name, address}); //DB에서 회원 정보 수정(세션에 들어있는 회원의 기본키와 수정하고자 할 값들)
        res.redirect('/user/info');
    } catch (error) {
        return next(error);
    }
};

// 회원탈퇴 페이지
const getDelete = (req, res) => {
    if(!req.isAuthenticated()) {
        return res.redirect('/user/login');
    }
    res.render('user/delete');
};

// 회원탈퇴 처리
const postDelete = async (req, res, next) => {
    if(!req.isAuthenticated()) {
        return res.redirect('/user/login');
    }
    const password = req.body.password;
    try {
        await userService.deleteUser(req.user.id, password);
        res.redirect('/');
    } catch (error) {
        return next(error);
    }
};

// 중복확인
const checkEmail = async (req, res, next) => {
    const {email} = req.query;
    try {
        const avaliable = await userService.checkEmail(email);
        res.json({avaliable});
    } catch (error) {
        return next(error);
    }
};
module.exports = {getJoin, postJoin, getLogin, logout, getInfo, getModify, postModify, getDelete, postDelete, checkEmail};