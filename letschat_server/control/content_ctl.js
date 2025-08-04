const { getContentBySendId } = require("../model/query/content");
const { msg } = require("../tools/index");

module.exports = {
  // 获取会话内容
  doGetContentBySendId: async function (req, res) {
    try {
      let { sendId, pageIndex, pageSize } = req.body;
      let queryResult = await getContentBySendId(sendId, pageIndex, pageSize);
      if (queryResult.state) {
        res.send(msg.sucess(queryResult.data, "成功"));
      } else {
        res.send(msg.error("获取数据失败"));
      }
    } catch (error) {
      res.send(msg.error(error.message));
    }
  },
};
