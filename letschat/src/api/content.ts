/**
 * @Author: ater
 * @Date: 2024/12/2 21:11:50
 * @LastEditors: ater
 * @LastEditTime: 2024/12/2 21:11:50
 * Description: 
 * Copyright: Copyright (©) 2024 ater. All rights reserved.
 */
import request from "../tools/request";

// 获取会话信息列表
export function getContentBySendId(data:any) {
  return request({
    url: "/api/content/getContentBySendId",
    method: "post",
    data
  });
}