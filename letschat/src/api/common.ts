/**
 * @Author: ater
 * @Date: 2024/12/2 21:11:47
 * @LastEditors: ater
 * @LastEditTime: 2024/12/2 21:11:47
 * Description: 
 * Copyright: Copyright (©) 2024 ater. All rights reserved.
 */
import request from "../tools/request";

// 上传文件
export function uploadFile(data: any) {
  return request({
    url: "/api/user/uploadFile",
    method: "post",
    data,
  });
}
