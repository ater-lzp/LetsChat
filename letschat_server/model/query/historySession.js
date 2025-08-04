const { info, db } = require("../../config");

// 新增历史会话
exports.insertHistorySession = function (historySession) {
  return new Promise((resolve, reject) => {
    try {
      db.query(
        `insert into history_session (FormId,ById) values("${historySession.FormId}","${historySession.ById}");`,
        (err, result) => {
          if (err) {
            console.log(err);

            reject(info.error("新增历史会话失败"));
          } else {
            resolve(info.sucess(null, "成功"));
          }
        }
      );
    } catch {
      reject(info.error("新增历史会话异常"));
    }
  });
};
// 获取历史会话列表
exports.getHistorySession = function (id, pageIndex, pageSize) {
  return new Promise((resolve, reject) => {
    try {
      const sql = `select a.*,c.Name,c.NickName,c.PersonalitySign,c.Mobile,c.Region,c.Avatar,c.Email,b.mark from history_session a,friend_list b,user c where c.Id = a.FormId and a.FormId = b.friendId  and a.ById = b.ById and a.ById =? limit ?,?`;
      db.query(sql, [id, (pageIndex - 1) * pageSize, pageSize], (err, user) => {
        if (err) {
          reject(info.error("查询历史会话列表失败"));
        } else {
          resolve(info.sucess(user, "成功"));
        }
      });
    } catch (err) {
      reject(info.error("查询历史会话列表异常"));
    }
  });
};

// 获取历史会话
exports.getOneHistorySession = function (byId, formId) {
  return new Promise((resolve, reject) => {
    try {
      const sql = `select a.*,c.Name,c.NickName,c.PersonalitySign,c.Mobile,c.Region,c.Avatar,c.Email,b.mark from history_session a,friend_list b,user c where c.Id = a.FormId and a.FormId = b.friendId  and a.ById = b.ById and a.ById ="${byId}" and a.FormId = "${formId}"`;
      db.query(sql, (err, user) => {
        if (err) {
          reject(info.error("查询历史会话失败"));
        } else {
          resolve(info.sucess(user, "成功"));
        }
      });
    } catch (err) {
      console.log(err);
      reject(info.error("查询历史会话异常"));
    }
  });
};
