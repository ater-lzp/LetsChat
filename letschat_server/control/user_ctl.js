const {
  getUSerList,
  getUserById,
  getRandomUser,
  getUserByEmail,
  getUserByOutTradeNo,
  getOnlineUserById,
  insertUser,
  updateUserOutTradeNoById,
  updateUserOnlineStateById,
  updateHistorySessionListById,
  updateUserNoCodeById,
  searchUser,
  addUser,
  requestUser,
  getRequestUserList,
  updateUserInfo,
  deleteUser,
  doForbidUser
} = require("../model/query/user");
const nodemailer = require("nodemailer");
const fs = require("fs");
const sessionEmail = {};
const config = require("../config");
const {
  msg,
  newGuid,
  getCode,
  dirExists,
  findToken,
} = require("../tools/index");
const tokenList = [];
module.exports = {
  // 根据Id获取用户信息
  doGetUserById: async function (req, res) {
    try {
      let { id } = req.body;
      let queryResult = await getUserById(id);
      if (queryResult.state) {
        res.send(msg.sucess(queryResult.data, "成功"));
      } else {
        res.send(msg.error("获取数据失败"));
      }
    } catch (error) {
      res.send(msg.error(error.message));
    }
  },
  //   获取用户列表
  doUserList: async function (req, res) {
    try {
      let { id, pageIndex, pageSize, type } = req.body;
      let queryResult = await getUSerList(id,type, pageIndex, pageSize);
      if (queryResult.state) {
        res.send(msg.sucess(queryResult.data, "成功"));
      } else {
        res.send(msg.error("获取数据失败"));
      }
    } catch (error) {
      res.send(msg.error(error.message));
    }
  },
  //   随机获取一条用户数据
  doGetRandomUser: async function (req, res) {
    try {
      let queryResult = await getRandomUser();
      if (queryResult.state) {
        res.send(msg.sucess(queryResult.data[0], "成功"));
      } else {
        res.send(msg.error("获取数据失败"));
      }
    } catch (error) {
      res.send(msg.error(error.message));
    }
  },
  // 登陆接口
  doLogin: async function (req, res) {
    try {
      let { email, password } = req.body;
      let queryResult = {
        myInfo: null,
        token: "",
      };
      let result = await getUserByEmail(email);
      if (result.state) {
        if (result.data.length > 0) {
          queryResult.myInfo = result.data[0];
          if (queryResult.myInfo.Password == password) {
            queryResult.token = newGuid();
            tokenList.push({
              id: queryResult.myInfo.Id,
              token: queryResult.token,
            });
            delete queryResult.myInfo.Password;
            delete queryResult.myInfo.HistorySessionList;
            res.send(msg.sucess(queryResult, "成功"));
          } else {
            res.send(msg.error("密码错误"));
            return;
          }
        } else {
          res.send(msg.error("该用户不存在"));
          return;
        }
      } else {
        res.send(msg.error("查询数据失败"));
        return;
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 发送邮箱验证码
  doSendVerificationCode: async function (req, res) {
    try {
      let { email, timestamp } = req.body;
      // 校验邮箱是否被注册
      let result = await getUserByEmail(email);
      if (result.state) {
        if (result.data.length > 0) {
          res.send(msg.error("该邮箱已被注册"));
          return;
        } else {
          // 创建发送邮件的请求对象
          let transporter = nodemailer.createTransport(config.emailConfig);
          let verificationCode = getCode(6);
          // 邮件信息
          let mailObj = {
            from: `Let's Chat<${config.emailConfig.auth.user}>`, // 发送方邮箱及标题
            to: email, // 对方邮箱地址
            subject: "账号注册", //
            html: `您正在注册LetsChat账号，本次请求的邮件验证码是：<b>${verificationCode}</b>（如非本人操作，请忽略该信息）`, // html格式
          };
          transporter.sendMail(mailObj, (err, info) => {
            if (err) {
              console.log("发邮件出错了", err);
              res.send(msg.sucess(null, "发邮件出错了"));
            } else {
              sessionEmail[timestamp] = verificationCode;
              res.send(msg.sucess(null, "发送验证码成功"));
              console.log("邮件发送成功");
            }
          });
        }
      } else {
        res.send(msg.error("获取数据失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 校验邮箱验证码
  doCheckVerificationCode: function (req, res) {
    try {
      let { verificationCode, timestamp } = req.body;
      if (sessionEmail[timestamp] == verificationCode) {
        delete sessionEmail[timestamp];
        res.send(msg.sucess(null, "验证码校验通过"));
      } else {
        res.send(msg.error("验证码校验失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 注册接口
  doRegister: async function (req, res) {
    try {
      let { email, name, nickName, password } = req.body;
      // 校验邮箱是否被注册
      let result = await getUserByEmail(email);
      if (result.state) {
        if (result.data.length > 0) {
          res.send(msg.error("该邮箱已被注册"));
          return;
        }
        // 新增用户
        let obj = {
          name,
          nickName,
          email,
          password,
          avatar: "default_avatar.jpg",
        };
        let result2 = await insertUser(obj);
        if (result2.state) {
          res.send(msg.sucess(null, "注册成功"));
        } else {
          res.send(msg.error("注册失败"));
        }
      } else {
        res.send(msg.error("获取数据失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 上传文件接口
  doUploadFile: (req, res) => {
    const files = req.files;
    const fileList = [];
    for (let i in files) {
      let file = files[i];
      fs.renameSync(file.path, `upload/${file.filename}${file.originalname}`);
      file.path = `${file.filename}${file.originalname}`;
      fileList.push(file);
    }
    res.send(msg.sucess(fileList, "上传文件成功"));
  },
  // 获取资源文件
  doGetFile: (req, res) => {
    req.query.url
      ? res.download(`upload/${req.query.url}`)
      : res.send(msg.error("获取数据失败"));
  },
  // 查询用户列表
  doSearchUser: (req, res) => {
    const { keyword } = req.body;
    searchUser(keyword)
      .then((result) => {
        res.send(msg.sucess(result.data, "查询成功"));
      })
      .catch((err) => {
        res.send(msg.error(err.message));
      });
  },
  // 添加好友
  doAdd: (req, res) => {
    const { id, remoteid, requestId, mark, remote_mark } = req.body;
    addUser(id, remoteid, requestId, mark, remote_mark)
      .then((result) => {
        // 告诉对端本地通过验证
        res.send(msg.sucess(null, "添加成功"));
      })
      .catch((err) => {
        res.send(msg.error(err.message));
      });
  },
  // 删除好友
  doDelete: (req, res) => {
    const { id, remoteid } = req.body;
    deleteUser(id, remoteid)
      .then((result) => {
        res.send(msg.sucess(null, "删除成功"));
      })
      .catch((err) => {
        res.send(msg.error(err.message));
      });
  },
  // 发送添加好友请求
  doRequestUser: (req, res) => {
    const { id, remoteid, content, mark } = req.body;
    requestUser(id, remoteid, content, mark)
      .then((result) => {
        res.send(msg.sucess(null, "发送成功"));
      })
      .catch((err) => {
        res.send(msg.error(err.message));
      });
  },
  // 验证token
  doCheckToken: (req, res) => {
    const { id, token } = req.body;
    if (findToken(tokenList, id, token)) {
      res.send(msg.sucess(null, "验证成功"));
    } else {
      res.send(msg.error("验证失败"));
    }
  },
  // 获取好友请求列表
  doRequestUserList: (req, res) => {
    const { id } = req.body;
    getRequestUserList(id)
      .then((result) => {
        res.send(msg.sucess(result.data, "获取成功"));
      })
      .catch((err) => {
        res.send(msg.error(err.message));
      });
  },
  // 根据邮箱修改用户信息
  doUpdateUserInfo: (req, res) => {
    const { email, name, nickName, personalitySign, region, avatar } = req.body;
    updateUserInfo(email, name, nickName, personalitySign, region, avatar)
      .then((result) => {
        res.send(msg.sucess(result.data, "修改成功"));
      })
      .catch((err) => {
        res.send(msg.error(err.message));
      });
  },
  // 禁用或启用账号
  forbidUser: (req, res) => {
    const { id,forbid } = req.body;
    doForbidUser(id,forbid)
      .then((result) => {
        res.send(msg.sucess(null, "修改成功"));
      })
      .catch((err) => {
        res.send(msg.error(err.message));
      });
  },
};
