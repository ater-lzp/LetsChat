import {
  SINGNAL_TYPE_ANSWER,
  SINGNAL_TYPE_CANDIDATE,
  SINGNAL_TYPE_FULL,
  SINGNAL_TYPE_IMPART,
  SINGNAL_TYPE_NEW_PEER,
  SINGNAL_TYPE_RESP_JOIN,
  SINGNAL_TYPE_PEER_LEAVE,
  SINGNAL_TYPE_OFFER,
} from "./config.js";
import { host, port } from "../../../assets/config.json";
import { io } from "socket.io-client";
import {
  handle_full,
  handle_impart,
  handle_new_peer,
  handle_peer_leave,
  handle_remote_answer,
  handle_remote_candidate,
  handle_remote_offer,
  handle_resp_join,
} from "./handle_function.js";
// import { Connection } from "./webSocket.js";
import { listen } from "./getUserMedia.js";
// ---实例化websocket---
export const socket = io(`http://${host}:${port}/call`);
// 接收消息
socket.on("call-server", (data) => {
  const json_msg = JSON.parse(data);
  switch (json_msg.cmd) {
    case SINGNAL_TYPE_FULL:
      handle_full(json_msg); //处理房间已满消息
      break;
    case SINGNAL_TYPE_NEW_PEER:
      handle_new_peer(json_msg); //处理新人加入房间消息
      break;
    case SINGNAL_TYPE_RESP_JOIN:
      handle_resp_join(json_msg); //处理房间已存在的人的消息
      break;
    case SINGNAL_TYPE_IMPART: //普通通知
      handle_impart(json_msg);
      break;
    case SINGNAL_TYPE_PEER_LEAVE:
      handle_peer_leave(json_msg); //处理有人离开房间的消息
      break;
    case SINGNAL_TYPE_OFFER:
      handle_remote_offer(json_msg); //处理offer消息
      break;
    case SINGNAL_TYPE_ANSWER:
      handle_remote_answer(json_msg); //处理answer消息
      break;
    case SINGNAL_TYPE_CANDIDATE:
      handle_remote_candidate(json_msg); //处理candidate消息
      break;
  }
});

export { listen };
