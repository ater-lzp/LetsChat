const {
  insertCommunity,
  getCommunityList,
  getCommunityLikeRecord,
  insertCommunityLikeRecord,
  deleteCommunityLikeRecord,
  getCommunityLikeCount,
  insertCommunityComment,
  getCommunityCommentList,
  deleteCommunityComment,
  getUnreadCommunityList,
  getCommunityMessageList,
  updateCommunityContentStateById,
  getNewCommunity,
  deleteCommunity
} = require("../model/query/community");
const { msg } = require("../tools/index");
const { nowTime } = require("../config");

module.exports = {
  // 发布社区
  doPublishComunity: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.PublishId > 0)) {
        res.send(msg.error("请登陆后再发布"));
        return;
      }
      if (!model.Content) {
        res.send(msg.error("内容不得为空"));
        return;
      }
      model.CreateDateUtc = nowTime();

      let result2 = await insertCommunity(model);
      if (result2.state) {
          const result3 = await getNewCommunity(model.PublishId)
          if (result3.state) {
            res.send(msg.sucess(result3.data, "发布成功"));
          }else {
            res.send(msg.error("发布失败"))
          }
      } else {
        res.send(msg.error("发布失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 获取社区内容
  doGetCommunityList: async function (req, res) {
    try {
      let model = req.body;
      if (Number(model.pageIndex) <= 0 || Number(model.pageSize) <= 0) {
        res.send(msg.error("参数必须大于零"));
        return;
      }
      let result = await getCommunityList(model);
      if (result.state) {
        // let queryData = result.data;
        // for (let i = 0, len = queryData.length; i < len; i++) {
        //   queryData[i].ImgList = JSON.parse(queryData[i].ImgList);
        //   let result2 = await getCommunityLikeRecord({
        //     userId: model.userId,
        //     communityId: queryData[i].Id,
        //   });
        //   if (result2.state) {
        //     queryData[i].IsLike = result2.data?.length > 0 ? true : false;
        //   }
        //   let result3 = await getCommunityLikeCount({
        //     communityId: queryData[i].Id,
        //   });
        //   queryData[i].LikeNum = result3.data.length;
        //   let result4 = await getCommunityCommentList({
        //     communityId: queryData[i].Id,
        //   });
        //   queryData[i].CommentList = result4.data;
        // }
        res.send(msg.sucess(result.data, "查询成功"));
      } else {
        res.send(msg.error("查询失败"));
      }
    } catch (err) {
      console.log(err);

      res.send(msg.error(err.message));
    }
  },
  // 新增社区喜爱
  doInsertCommunityLikeRecord: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.userId > 0 && model.communityId > 0)) {
        res.send(msg.error("缺乏必要参数"));
        return;
      }
      let result = await getCommunityLikeRecord(model);
      if (result.state) {
        if (result.data.length == 0) {
          let result2 = await insertCommunityLikeRecord(model);
          if (result2.state) {
            let result3 = await getCommunityLikeCount({
              communityId: model.communityId,
            });
            let count = result3.state ? result3.data.length : -1;
            res.send(msg.sucess(count, "点赞成功"));
          } else {
            res.send(msg.error("点赞异常"));
          }
        } else {
          res.send(msg.sucess(null, "点赞成功"));
        }
      } else {
        res.send(msg.error("点赞失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 删除社区喜爱
  doDeleteCommunityLikeRecord: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.userId > 0 && model.communityId > 0)) {
        res.send(msg.error("缺乏必要参数"));
        return;
      }
      let result = await deleteCommunityLikeRecord(model);
      if (result.state) {
        let result2 = await getCommunityLikeCount({
          communityId: model.communityId,
        });
        let count = result2.state ? result2.data.length : -1;
        res.send(msg.sucess(count, "取消成功"));
      } else {
        res.send(msg.error("取消失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 新增社区评论
  doInsertCommunityComment: async function (req, res) {
    try {
      console.log(req.body);
      
      let model = req.body;
      if (!(model.sendId > 0)) {
        res.send(msg.error("请登陆后再发布"));
        return;
      }
      if (!(model.communityId > 0)) {
        res.send(msg.error("社区Id不得为空"));
        return;
      }
      if (!model.content) {
        res.send(msg.error("内容不得为空"));
        return;
      }
      model.createDateUtc = nowTime();
      let result = await insertCommunityComment(model);
      if (result.state) {
        res.send(msg.sucess(null, "评论成功"));
      } else {
        res.send(msg.error("评论失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 获取社区评论
  doGetCommunityCommentList: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.communityId > 0)) {
        res.send(msg.error("社区Id不得为空"));
        return;
      }
      let result = await getCommunityCommentList(model);
      if (result.state) {
        res.send(msg.sucess(result.data, "查询成功"));
      } else {
        res.send(msg.error("查询失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 删除社区评论
  doDeleteCommunityComment: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.id > 0)) {
        res.send(msg.error("缺乏必要参数"));
        return;
      }
      let result = await deleteCommunityComment(model);
      if (result.state) {
        res.send(msg.sucess(null, "删除成功"));
      } else {
        res.send(msg.error("删除失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 获取用户未读信息
  doGetUnreadCommunityList: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.receiverId > 0)) {
        res.send(msg.error("Id不得为空"));
        return;
      }
      let result = await getUnreadCommunityList(model);
      if (result.state) {
        res.send(msg.sucess(result.data, "查询成功"));
      } else {
        res.send(msg.error("查询失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 获取用户评论消息
  doGetCommunityMessageList: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.receiverId > 0)) {
        res.send(msg.error("Id不得为空"));
        return;
      }
      let result = await getCommunityMessageList(model);
      if (result.state) {
        res.send(msg.sucess(result.data, "查询成功"));
      } else {
        res.send(msg.error("查询失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
  // 更新用户的消息阅读状态
  doUpdateCommunityContentStateById: async function (req, res) {
    try {
      let model = req.body;
      if (!(model.receiverId > 0)) {
        res.send(msg.error("Id不得为空"));
        return;
      }
      let result = await updateCommunityContentStateById(model);
      if (result.state) {
        res.send(msg.sucess(result.data, "更新成功"));
      } else {
        res.send(msg.error("更新失败"));
      }
    } catch (err) {
      res.send(msg.error(err.message));
    }
  },
 async doDeleteCommunity( req,res){
  const {id} = req.body
  let result = await deleteCommunity(id)
  if(result.state){
    res.send(msg.sucess(null,'删除成功'))
  }else{
    res.send(msg.error('删除失败'))
  }
  }
};
