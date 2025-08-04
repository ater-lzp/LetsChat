import {
  SINGNAL_TYPE_JOIN,
  SINGNAL_TYPE_LEAVE,
  SINGNAL_TYPE_OFFER,
  SINGNAL_TYPE_ANSWER,
} from "./config.js";
import config from "./config.js";
import { socket } from "./mian.js";
import { close_mediaStream } from "./getUserMedia.js";
import { createPeerConnection } from "./RTCPeerConnection.js";
// 主动加入房间
export function do_join(roomId) {
  const JSON_MSG = {
    cmd: SINGNAL_TYPE_JOIN,
    roomId: config.roomId,
    uid: config.local_userId,
  };
  console.log(JSON_MSG);
  
  socket.emit('call-client',JSON.stringify(JSON_MSG));
}
// 主动离开
export function do_leave() {
  close_mediaStream(config.local_stream);
  const JSON_MSG = {
    cmd: SINGNAL_TYPE_LEAVE,
    roomId: config.roomId,
    uid: config.local_userId,
  };
  socket.emit('call-client',JSON.stringify(JSON_MSG));
}
// offer
export function do_offer() {
  if (!config.peer_connection) {
    createPeerConnection();
  }
  config.peer_connection
    .createOffer()
    .then(create_offer_send_message)
    .catch(handle_create_offer_error);
}

//answer
export function do_answer() {
  config.peer_connection
    .createAnswer()
    .then(create_answer_send_message)
    .catch(handle_create_answer_error);
}
//提供sdp
function create_offer_send_message(session_description) {
  config.peer_connection
    .setLocalDescription(session_description)
    .then(() => {
      const JOSN_MSG = {
        cmd: SINGNAL_TYPE_OFFER,
        roomId: config.roomId,
        uid: config.local_userId,
        remoteUid: config.remoteUid,
        msg: JSON.stringify(session_description),
      };
      socket.emit('call-client',JSON.stringify(JOSN_MSG));
      console.log(
        "emit offer message:" + JSON.stringify(JSON.stringify(JOSN_MSG))
      );
    })
    .catch((err) => {
      console.log("offer setLocalDiscription failed:" + err);
    });
}
//回复sdp
function create_answer_send_message(session_description) {
  config.peer_connection
    .setLocalDescription(session_description)
    .then(() => {
      const JOSN_MSG = {
        cmd: SINGNAL_TYPE_ANSWER,
        roomId: config.roomId,
        uid: config.local_userId,
        remoteUid: config.remoteUid,
        msg: JSON.stringify(session_description),
      };
      socket.emit('call-client',JSON.stringify(JOSN_MSG));
      console.log(
        "emit offer message:" + JSON.stringify(JSON.stringify(JOSN_MSG))
      );
    })
    .catch((err) => {
      console.log("offer setLocalDescription failed:" + err);
    });
}

//处理创建offer失败
function handle_create_offer_error(error) {
  console.log("handle_create_offer_error:" + error);
}
//处理answer失败
function handle_create_answer_error(error) {
  console.log("handle_create_answer_error:" + error);
}
