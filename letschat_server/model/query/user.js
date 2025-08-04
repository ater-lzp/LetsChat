const { info, db, nowTime } = require("../../config");
// 获取好友列表
exports.getUSerList = function (id, type, pageIndex, pageSize) {
  return new Promise((resolve, reject) => {
    try {      
      let sql = `SELECT a.Id,a.NickName,a.Name,a.PersonalitySign,a.Mobile,a.OnlineState,a.Avatar,a.Region,a.Email,a.OutTradeNo,a.forbid,b.mark FROM user a,friend_list b WHERE a.Id = b.friendId and b.ById = "${id}" LIMIT ${(pageIndex - 1) * pageSize},${pageSize};`
      if (type == "any") {
        sql = `select Id,NickName,Name,PersonalitySign,Mobile,OnlineState,Avatar,Region,Email,OutTradeNo,forbid from user limit ${(pageIndex - 1) * pageSize},${pageSize}`;
      } 
      db.query(sql, (err, user) => {
        if (err) {                    
          reject(info.error("查询好友列表失败"));
        } else {
          resolve(info.sucess(user, "成功"));
        }
      });
    } catch(err) {
      console.log(err);
      
      reject(info.error("查询用户列表异常"));
    }
  });
};

// 根据Id获取用户信息
exports.getUserById = function (id) {
  return new Promise((resolve, reject) => {
    try {
      db.query(
        `select Id,Name,NickName,PersonalitySign,Mobile,Region,Avatar,Email,OutTradeNo,NoCode,OnlineState from user where Id = "${id}"`,
        (err, user) => {
          if (err) {
            reject(info.error("查询用户信息失败"));
          } else {
            resolve(info.sucess(user, "成功"));
          }
        }
      );
    } catch {
      reject(info.error("查询用户信息异常"));
    }
  });
};

// 根据email获取用户信息
exports.getUserByEmail = function (email) {
  return new Promise((resolve, reject) => {
    try {
      db.query(`select * from user where Email = "${email}"`, (err, user) => {
        if (err) {
          reject(info.error("根据email获取用户信息失败"));
        } else {
          resolve(info.sucess(user, "成功"));
        }
      });
    } catch {
      reject(info.error("根据email获取用户信息异常"));
    }
  });
};

// 新增用户
exports.insertUser = function (user) {
  return new Promise((resolve, reject) => {
    try {
      db.query(
        `insert into user (Name,NickName,Email,Password,Avatar) values("${user.name}","${user.nickName}","${user.email}","${user.password}","${user.avatar}");`,
        (err, result) => {
          if (err) {
            reject(info.error("新增用户失败"));
          } else {
            resolve(info.sucess(null, "成功"));
          }
        }
      );
    } catch {
      reject(info.error("新增用户异常"));
    }
  });
};

// 根据Id更新用户的socket.id
exports.updateUserOutTradeNoById = function (id, outTradeNo) {
  return new Promise((resolve, reject) => {
    try {
      db.query(
        `update user set OutTradeNo = "${outTradeNo}" where Id = "${id}"`,
        (err, result) => {
          if (err) {
            reject(info.error("更新用户socket.id失败"));
          } else {
            resolve(info.sucess(null, "成功"));
          }
        }
      );
    } catch {
      reject(info.error("更新用户socket.id异常"));
    }
  });
};

// 根据Id更新用户的在线状态
exports.updateUserOnlineStateById = function (id, onlineState) {
  return new Promise((resolve, reject) => {
    try {
      db.query(
        `update user set OnlineState = ${onlineState} where Id = "${id}"`,
        (err, result) => {
          if (err) {
            reject(info.error("更新在线状态失败"));
          } else {
            resolve(info.sucess(null, "成功"));
          }
        }
      );
    } catch {
      reject(info.error("更新在线状态异常"));
    }
  });
};

// 根据Id更新用户的历史会话列表
exports.updateHistorySessionListById = function (historySessionList, id) {
  return new Promise((resolve, reject) => {
    try {
      db.query(
        `update user set HistorySessionList = '${historySessionList}' where Id = ${id}`,
        (err, result) => {
          if (err) {
            reject(info.error("更新历史会话列表失败"));
          } else {
            resolve(info.sucess(null, "成功"));
          }
        }
      );
    } catch {
      reject(info.error("更新历史会话列表异常"));
    }
  });
};

// 根据socket.id获取用户信息
exports.getUserByOutTradeNo = function (outTradeNo) {
  return new Promise((resolve, reject) => {
    try {
      db.query(
        `select * from user where OutTradeNo = "${outTradeNo}"`,
        (err, user) => {
          if (err) {
            reject(info.error("根据socket.id获取用户信息失败"));
          } else {
            resolve(info.sucess(user, "成功"));
          }
        }
      );
    } catch {
      reject(info.error("根据socket.id获取用户信息异常"));
    }
  });
};

// 根据Id更新用户的时间戳
exports.updateUserNoCodeById = function (id, noCode) {
  return new Promise((resolve, reject) => {
    try {
      let sql = `update user set NoCode = ${noCode} where Id = "${id}"`;
      db.query(sql, (err, result) => {
        if (err) {
          reject(info.error("更新用户时间戳失败"));
        } else {
          resolve(info.sucess(null, "成功"));
        }
      });
    } catch {
      reject(info.error("更新用户时间戳异常"));
    }
  });
};

// 根据邮箱或者昵称查找用户
exports.searchUser = (keyword) => {
  return new Promise((resolve, reject) => {
    try {
      if (!keyword) throw Error("keyword不能为空");
      const sql = `select Id,NickName,PersonalitySign,Mobile,OnlineState,Avatar,Region,Email,OutTradeNo from user where email = ? or NickName = ?`;
      db.query(sql, [keyword, keyword], (err, result) => {
        if (err) {
          reject(info.error("查询用户列表失败"));
        } else {
          resolve(info.sucess(result, "成功"));
        }
      });
    } catch (error) {
      reject(info.error(error.message));
    }
  });
};

// 添加好友
exports.addUser = (id, remoteid, requestId, mark, remote_mark) => {
  return new Promise((resolve, reject) => {
    try {
      mark = mark = "" ? null : mark;
      if (!id || !remoteid) throw Error("id或remoteid不能为空");
      const sql = `insert into friend_list values (null,?,?,?,?),(null,?,?,?,?);
      update friend_request set state =1 where id = ?;`;
      db.query(
        sql,
        [
          id,
          remoteid,
          nowTime(),
          mark,
          remoteid,
          id,
          nowTime(),
          remote_mark,
          requestId,
        ],
        (err, result) => {
          console.log(err);

          if (err) {
            reject(info.error("添加失败"));
          } else {
            resolve(info.sucess(result, "成功"));
          }
        }
      );
    } catch (error) {
      reject(info.error(error.message));
    }
  });
};

// 发送好友申请
exports.requestUser = (id, remoteid, content, mark) => {
  return new Promise((resolve, reject) => {
    try {
      if (!id || !remoteid) throw Error("id或remoteid不能为空");
      const sql = `insert into friend_request values (null,?,?,?,?,?,?);`;
      db.query(
        sql,
        [id, remoteid, nowTime(), content, mark, 0],
        (err, result) => {
          if (err) {
            reject(info.error("添加失败"));
          } else {
            resolve(info.sucess(result, "成功"));
          }
        }
      );
    } catch (error) {
      reject(info.error(error.message));
    }
  });
};

// 获取好友请求表
exports.getRequestUserList = (id) => {
  return new Promise((resolve, reject) => {
    try {
      const sql =
        "SELECT a.Id userId,a.NickName,a.Avatar,b.*  FROM `user` a , friend_request b WHERE( a.Id = b.recipientid OR a.Id = b.senderId)  and (b.senderId= ? or b.recipientid= ?) ";
      db.query(sql, [id, id], (err, result) => {
        if (err) {
          reject(info.error("获取失败"));
        } else {
          resolve(info.sucess(result, "获取成功"));
        }
      });
    } catch (error) {
      reject(info.error(error.message));
    }
  });
};

// 根据邮箱修改个人信息
exports.updateUserInfo = (
  email,
  name,
  nickName,
  personalitySign,
  region,
  avatar
) => {
  return new Promise((resolve, reject) => {
    try {
      const sql =
        "update user set name=?,nickName=?,personalitySign=?,region=?,avatar=? where email=?";
      db.query(
        sql,
        [name, nickName, personalitySign, region, avatar, email],
        (err, result) => {
          if (err) {
            reject(info.error("修改失败"));
          } else {
            resolve(info.sucess(result, "修改成功"));
          }
        }
      );
    } catch (error) {
      reject(info.error(error.message));
    }
  });
};

exports.deleteUser = (id, remoteid) => {
  return new Promise((resolve, reject) => {
    const sql = `CALL deleteFriend(?,?);`;
    db.query(sql, [id, remoteid], (err, result) => {
      if (err) {
        reject(info.error("删除失败"));
      } else {
        resolve(info.sucess(result, "删除成功"));
      }
    });
  });
};

exports.doForbidUser = (id,forbid) => {
return new Promise((resolve, reject) => {
  const sql = `update user set forbid = '${forbid}' where Id = "${id}"`;
  db.query(sql, (err, result) => {
    if (err) {
      reject(info.error("修改状态失败"));
    } else {
      resolve(info.sucess(null, "修改状态成功"));
    }
  });
});
};