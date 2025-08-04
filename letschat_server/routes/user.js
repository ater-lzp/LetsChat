var express = require("express");
var {
  doCheckVerificationCode,
  doGetFile,
  doGetRandomUser,
  doGetUserById,
  doLogin,
  doRegister,
  doSendVerificationCode,
  doUploadFile,
  doUserList,
  doSearchUser,
  doAdd,
  doRequestUser,
  doCheckToken,
  doRequestUserList,
  doUpdateUserInfo,
  doDelete,
  forbidUser
} = require("../control/user_ctl");
var router = express.Router();
const multer = require("multer");

// 根据Id获取用户信息
router.post("/getUserById", doGetUserById);
// 获取用户列表
router.post("/userList", doUserList);
// 随机获取一条用户数据
router.post("/getRandomUser", doGetRandomUser);
// 登陆接口
router.post("/login", doLogin);
// 发送邮箱验证码
router.post("/sendVerificationCode", doSendVerificationCode);
// 校验邮箱验证码
router.post("/checkVerificationCode", doCheckVerificationCode);
// 注册接口
router.post("/register", doRegister);
// 上传文件接口
router.post(
  "/uploadFile",multer({ dest: "upload" }).array("file", 9),doUploadFile);
// 获取资源文件
router.get("/getFile", doGetFile);
// 查询用户列表
router.post("/searchUser", doSearchUser);
// 添加好友
router.post("/add", doAdd);
// 申请添加好友
router.post("/requestUser", doRequestUser);
// 验证token是否存在
router.post("/checkToken",doCheckToken );
// 获取好友申请列表
router.post("/RequestUserList",doRequestUserList)
// 根据邮箱修改用户信息
router.post("/updateUser",doUpdateUserInfo)
// 删除好友
router.post("/deleteUser",doDelete)
// 修改登陆权限
router.post("/forbidUser",forbidUser)
module.exports = router;
