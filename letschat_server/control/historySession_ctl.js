const {
  insertHistorySession,
  getHistorySession,
  getOneHistorySession,
} = require("../model/query/historySession");
const { msg } = require("../tools/index");

module.exports = {
  // 获取历史会话列表
  doGetHistorySessionById: async function (req, res) {
    let { id, pageIndex, pageSize } = req.body;
    let queryResult = await getHistorySession(id, pageIndex, pageSize);
    if (queryResult.state) {
      res.send(msg.sucess(queryResult.data, "成功"));
    } else {
      res.send(msg.error("获取数据失败"));
    }
  },
  // 新增历史会话
  doInsertHistorySession: async function (req, res) {
    try {
      let params = req.body;
      let queryResult = await getOneHistorySession(params.byId, params.formId);
      if (queryResult.state && queryResult.data.length == 0) {
        let historySession = {
          FormId: params.formId,
          Name: params.name,
          NickName: params.nickName,
          PersonalitySign: params.personalitySign || null,
          Mobile: params.mobile || null,
          Region: params.region || null,
          Avatar: params.avatar,
          Email: params.email,
          ById: params.byId,
        };
        await insertHistorySession(historySession);
      }
      const result = await getOneHistorySession(params.byId, params.formId);
      res.send(msg.sucess(result.data[0], "成功"));
    } catch (error) {
      res.send(msg.error(error.message));
    }
  },
};
