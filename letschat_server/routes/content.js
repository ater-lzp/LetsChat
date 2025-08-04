var express = require("express");
var router = express.Router();
const { doGetContentBySendId } = require("../control/content_ctl");

// 获取会话内容
router.post("/getContentBySendId", doGetContentBySendId);

module.exports = router;
