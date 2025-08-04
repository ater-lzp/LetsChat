import config from "./config.js";
import { stun_turn_url, SINGNAL_TYPE_CANDIDATE } from "./config.js";
import { socket } from "./mian.js";
//---创建RTC连接---
//创建PeerConnection实例，用于管理WebRTC连接
export function createPeerConnection() {
  const defaultConfiguration = {
    bundlePolicy: "max-bundle",
    rtcpMuxPolicy: "require",
    iceTransportPolicy: "all", //relay 或者
    // 修改ice数组测试效果，需要进行封装
    iceServers: [
      {
        urls: [
          `turn:${stun_turn_url}?transport=udp`,
          `turn:${stun_turn_url}?transport=tcp`, // 可以插入多个进行备选
        ],
        username: "ater",
        credential: "123456",
      },
      {
        urls: [`stun:${stun_turn_url}`],
      },
    ],
  };
  // 创建连接
  config.peer_connection = new RTCPeerConnection(defaultConfiguration);
  // 监听对端ice candidate
  config.peer_connection.addEventListener("icecandidate", handle_icecandidate);
  // 监听对端track
  config.peer_connection.addEventListener("track", handle_remoteStreamAdd);
  // 添加本地流
  config.local_stream.getTracks().forEach((track) => {
    config.peer_connection.addTrack(track, config.local_stream);
  });
}

//处理ICE候选事件的函数
function handle_icecandidate(event) {
  console.log("handle_icecandidate");
  if (event.candidate) {
    var candidateJson = {
      label: event.candidate.sdpMLineIndex,
      id: event.candidate.sdpMid,
      candidate: event.candidate.candidate,
    };
    const JSON_MSG = {
      cmd: SINGNAL_TYPE_CANDIDATE,
      roomId: config.roomId,
      uid: config.local_userId,
      remoteUid: config.remoteUid,
      msg: JSON.stringify(candidateJson),
    };
    socket.emit('call-client',JSON.stringify(JSON_MSG));
    console.log("send candidate message:" + JSON.stringify(JSON_MSG));
  } else {
    console.log("End OF candidate");
  }
}
// 处理远程流添加事件
function handle_remoteStreamAdd(event) {
  console.log("handle_remoteStreamAdd");
  config.remote_stream = event.streams[0];
  config.remote_video.srcObject = config.remote_stream;
}
