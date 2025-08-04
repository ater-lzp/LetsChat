var express = require("express");
var router = express.Router();
const {
  doDeleteCommunityComment,
  doDeleteCommunityLikeRecord,
  doGetCommunityCommentList,
  doGetCommunityList,
  doGetCommunityMessageList,
  doGetUnreadCommunityList,
  doInsertCommunityComment,
  doInsertCommunityLikeRecord,
  doPublishComunity,
  doUpdateCommunityContentStateById,
  doDeleteCommunity
} = require("../control/community_ctl");
// 发布社区
router.post("/publishComunity", doPublishComunity);
// 获取社区内容
router.post("/getCommunityList", doGetCommunityList);
// 新增社区喜爱
router.post("/insertCommunityLikeRecord", doInsertCommunityLikeRecord);
// 删除社区喜爱
router.post("/deleteCommunityLikeRecord", doDeleteCommunityLikeRecord);
// 新增社区评论
router.post("/insertCommunityComment", doInsertCommunityComment);
// 获取社区评论
router.post("/getCommunityCommentList", doGetCommunityCommentList);
// 删除社区评论
router.post("/deleteCommunityComment", doDeleteCommunityComment);
// 获取用户未读信息
router.post("/getUnreadCommunityList", doGetUnreadCommunityList);
// 获取用户评论消息
router.post("/getCommunityMessageList", doGetCommunityMessageList);
// 更新用户的消息阅读状态
router.post("/updateCommunityContentStateById",doUpdateCommunityContentStateById);
// 删除帖子
router.post("/deleteCommunity",doDeleteCommunity);
module.exports = router;
