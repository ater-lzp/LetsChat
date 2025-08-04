/**
 * @Author: ater
 * @Date: 2024/12/2 21:11:53
 * @LastEditors: ater
 * @LastEditTime: 2024/12/2 21:11:53
 * Description: 
 * Copyright: Copyright (©) 2024 ater. All rights reserved.
 */
import request from "../tools/request";

// 获取历史会话列表
export function getHistorySessionById(data:any) {
  return request({
    url: "/api/history/getHistorySessionById",
    method: "post",
    data
  });
}

// 插入历史会话
export function insertHistorySession(data:any) {
  return request({
    url: "/api/history/insertHistorySession",
    method: "post",
    data
  });
}