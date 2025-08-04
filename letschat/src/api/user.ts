/**
 * @Author: ater
 * @Date: 2024/12/2 21:11:56
 * @LastEditors: ater
 * @LastEditTime: 2024/12/2 21:11:56
 * Description: 
 * Copyright: Copyright (©) 2024 ater. All rights reserved.
 */
import request from "../tools/request";

// 通过Id获取用户信息
export function getUserById(data: any) {
  return request({
    url: "/api/user/getUserById",
    method: "post",
    data,
  });
}

// 获取用户列表
export function userList(data: any) {
  return request({
    url: "/api/user/userList",
    method: "post",
    data,
  });
}

// 登陆
export function login(data: any) {
  return request({
    url: "/api/user/login",
    method: "post",
    data,
  });
}

// 发送邮箱验证码
export function sendVerificationCode(data: any) {
  return request({
    url: "/api/user/sendVerificationCode",
    method: "post",
    data,
  });
}

// 注册
export function register(data: any) {
  return request({
    url: "/api/user/register",
    method: "post",
    data,
  });
}

// 随机获取一位用户
export function getRandomUser(data: any) {
  return request({
    url: "/api/user/getRandomUser",
    method: "post",
    data,
  });
}

// 检验验证码
export function checkVerificationCode(data: any) {
  return request({
    url: "/api/user/checkVerificationCode",
    method: "post",
    data,
  });
}

// 验证token
export function checkToken(data: any) {
  return request({
    url: "/api/user/checkToken",
    method: "post",
    data,
  });
}
// 搜索用户
export function searchUserByKeword(data: any) {
  return request({
    url: "/api/user/searchUser",
    method: "post",
    data,
  });
}
// 发送添加朋友请求
export function doRequestUser(data: any) {
  return request({
    url: "/api/user/requestUser",
    method: "post",
    data,
  });
}

// 获取好友请求
export function doGetRequestUser(data: any) {
  return request({
    url: "/api/user/RequestUserList",
    method: "post",
    data,
  });
}

// 添加好友
export function doAddFriend(data: any) {
  return request({
    url: "/api/user/add",
    method: "post",
    data,
  });
}
export function deleteUser(data:any) {
  return request({
    url: "/api/user/deleteUser",
    method: "post",
    data,
  });
}

// 修改信息
export const updateUser = (data: any) => {
  return request({
    url: "/api/user/updateUser",
    method: "post",
    data,
  });
};
// 修改信息
export const forbidUser = (data: any) => {
  return request({
    url: "/api/user/forbidUser",
    method: "post",
    data,
  });
};