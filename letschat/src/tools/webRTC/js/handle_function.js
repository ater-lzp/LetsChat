import config from "./config.js";
import { close_mediaStream } from "./getUserMedia.js";
import { do_answer, do_offer } from "./do_function.js";
import { createPeerConnection } from "./RTCPeerConnection.js";
export function handle_full(json) {
  alert(`房间${json.roomId}已满,请换一个房间`);
  close_mediaStream(config.local_stream);
  config.roomId = 0;
}
export function handle_new_peer(json) {
  console.info("handle_new_peer,remoteUid" + json.remoteUid);
  config.remoteUid = json.remoteUid;
  do_offer(config.remoteUid);
}
export function handle_resp_join(json) {
  console.info("handle_resp_join,remoteUid" + json.remoteUid);
  config.remoteUid = json.remoteUid;
  // do_offer(remoteUid);
}
export function handle_impart(json) {
  console.log("server:" + json.msg);
}
export function handle_peer_leave(json) {
  console.log("handle_peer_leave,remoteUid" + json.remoteUid);
  config.remoteUid = "";
  config.remote_video.srcObject = null;
  // close_mediaStream(remote_stream);
}
export function handle_remote_offer(message) {
  console.log("handle_remote_offer");
  if (!config.peer_connection) {
    createPeerConnection();
  }
  const desc = JSON.parse(message.msg);
  config.peer_connection.setRemoteDescription(desc);
  do_answer();
}
export function handle_remote_answer(message) {
  console.info("handle_remote_answer");
  const desc = JSON.parse(message.msg);
  config.peer_connection.setRemoteDescription(desc);
}
export function handle_remote_candidate(message) {
  console.info("handle_remote_candidate");
  const json_msg = JSON.parse(message.msg);
  var candidateMsg = {
    sdpMLineIndex: json_msg.label,
    sdpMid: json_msg.id,
    candidate: json_msg.candidate,
  };
  var candidate = new RTCIceCandidate(candidateMsg);
  config.peer_connection.addIceCandidate(candidate).catch((err) => {
    console.log("addIceCandidate failed:" + err);
  });
}
