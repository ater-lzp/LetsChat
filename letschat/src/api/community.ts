/**
 * @Author: ater
 * @Date: 2024/12/2 21:11:43
 * @LastEditors: ater
 * @LastEditTime: 2024/12/2 21:11:43
 * Description:
 * Copyright: Copyright (©) 2024 ater. All rights reserved.
 */
import request from "../tools/request";
// 发布社区
export function doPublishComunity(data: any) {
  return request({
    url: "/api/community/publishComunity",
    method: "post",
    data,
  });
}
//   获取社区内容
export function doGetCommunityList(data: any) {
  return request({
    url: "/api/community/getCommunityList",
    method: "post",
    data,
  });
}
//   新增社区喜爱
export function doInsertCommunityLikeRecord(data: any) {
  return request({
    url: "/api/community/insertCommunityLikeRecord",
    method: "post",
    data,
  });
}
//   删除社区喜爱
export function deleteCommunityLikeRecord(data: any) {
  return request({
    url: "/api/community/deleteCommunityLikeRecord",
    method: "post",
    data,
  });
}
//   新增社区评论
export function doInsertCommunityComment(data: any) {
  return request({
    url: "/api/community/insertCommunityComment",
    method: "post",
    data,
  });
}
// 获取社区评论
export function doGetCommunityCommentList(data: any) {
  return request({
    url: "/api/community/getCommunityCommentList",
    method: "post",
    data,
  });
}
//   删除社区评论
export function doDeleteCommunityComment(data: any) {
  return request({
    url: "/api/community/deleteCommunityComment",
    method: "post",
    data,
  });
}
//   获取用户未读信息
export function doGetUnreadCommunityList(data: any) {
  return request({
    url: "/api/community/getUnreadCommunityList",
    method: "post",
    data,
  });
}
//   获取用户评论消息
export function doGetCommunityMessageList(data: any) {
  return request({
    url: "/api/community/getCommunityMessageList",
    method: "post",
    data,
  });
}
//   更新用户的消息阅读状态
export function doUpdateCommunityContentStateById(data: any) {
  return request({
    url: "/api/community/updateCommunityContentStateById",
    method: "post",
    data,
  });
}
export function deleteCommunity(data:any) {
  return request({
    url: "/api/community/deleteCommunity",
    method: "post",
    data,
  });
}
