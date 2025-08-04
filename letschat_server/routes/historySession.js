var express = require("express");
var router = express.Router();
const {
  doGetHistorySessionById,
  doInsertHistorySession,
} = require("../control/historySession_ctl");

// 获取历史会话列表
router.post("/getHistorySessionById", doGetHistorySessionById);
// 新增历史会话     
router.post("/insertHistorySession", doInsertHistorySession);

module.exports = router;
