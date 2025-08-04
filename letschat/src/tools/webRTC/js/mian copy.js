//对端流
let remote_stream = null;
//本地流
let local_stream = null;
// 本地用户id
const local_userId = Math.random().toString(36).substring(2);
// 对端用户id
let remoteUid = "";
// 房间id
let roomId = 0;
// 视频dom
const local_video = document.getElementById("my_video");
// 对端视频dom
const remote_video = document.getElementById("anohter_video");

//stun 服务器地址
const stun_url = "stunserver2024.stunprotocol.org:3478";

const SINGNAL_TYPE_IMPART = "impart";
const SINGNAL_TYPE_JOIN = "join"; //主动加入房间
const SINGNAL_TYPE_RESP_JOIN = "resp-join"; //告诉加入者对方是谁
const SINGNAL_TYPE_FULL = "room-full"; //告诉加入者房间已满
const SINGNAL_TYPE_LEAVE = "leave"; //主动离开房间
const SINGNAL_TYPE_NEW_PEER = "new-peer"; //有人加入时，通知已经加入房间的人
const SINGNAL_TYPE_PEER_LEAVE = "peer-leave"; //有人离开时，通知在房间里的人
const SINGNAL_TYPE_OFFER = "offer"; //offer发送offer给对端peer
const SINGNAL_TYPE_ANSWER = "answer"; //answer发送offer给对端peer
const SINGNAL_TYPE_CANDIDATE = "candidate"; //candidate发送candidate给对端peer

let peer_connection = null;

//---创建RTC连接---
//创建PeerConnection实例，用于管理WebRTC连接
function createPeerConnection() {
  const defaultConfiguration = {
    bundlePolicy: "max-bundle",
    rtcpMuxPolicy: "require",
    iceTransportPolicy: "all", //relay 或者
    // 修改ice数组测试效果，需要进行封装
    iceServers: [
      {
        urls: [
          "turn:10.11.13.77:3478?transport=udp",
          "turn:10.11.13.77:3478?transport=tcp", // 可以插入多个进行备选
        ],
        username: "ater",
        credential: "123456",
      },
      {
        urls: [`stun:${stun_url}`],
      },
    ],
  };
  // 创建连接
  peer_connection = new RTCPeerConnection(defaultConfiguration);
  // 监听对端ice candidate
  peer_connection.addEventListener("icecandidate", handle_icecandidate);
  // 监听对端track
  peer_connection.addEventListener("track", handle_remoteStreamAdd);
  // 添加本地流
  local_stream.getTracks().forEach((track) => {
    peer_connection.addTrack(track, local_stream);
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
      roomId,
      uid: local_userId,
      remoteUid,
      msg: JSON.stringify(candidateJson),
    };
    ws.send(JSON.stringify(JSON_MSG));
    console.log("send candidate message:" + JSON.stringify(JSON_MSG));
  } else {
    console.log("End OF candidate");
  }
}
// 处理远程流添加事件
function handle_remoteStreamAdd(event) {
  console.log("handle_remoteStreamAdd");
  remote_stream = event.streams[0];
  remote_video.srcObject = remote_stream;
}

//提供sdp
function create_offer_send_message(session_description) {
  peer_connection
    .setLocalDescription(session_description)
    .then(() => {
      const JOSN_MSG = {
        cmd: SINGNAL_TYPE_OFFER,
        roomId,
        uid: local_userId,
        remoteUid,
        msg: JSON.stringify(session_description),
      };
      ws.send(JSON.stringify(JOSN_MSG));
      console.log(
        "send offer message:" + JSON.stringify(JSON.stringify(JOSN_MSG))
      );
    })
    .catch((err) => {
      console.log("offer setLocalDiscription failed:" + err);
    });
}

//回复sdp
function create_answer_send_message(session_description) {
  peer_connection
    .setLocalDescription(session_description)
    .then(() => {
      const JOSN_MSG = {
        cmd: SINGNAL_TYPE_ANSWER,
        roomId,
        uid: local_userId,
        remoteUid,
        msg: JSON.stringify(session_description),
      };
      ws.send(JSON.stringify(JOSN_MSG));
      console.log(
        "send offer message:" + JSON.stringify(JSON.stringify(JOSN_MSG))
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

//---获取媒体---
async function openCamera(dom) {
  try {
    local_stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    //加入房间
    do_join(roomId);
    dom.srcObject = local_stream;
    remote_stream = local_stream;
  } catch (error) {
    console.log("getUserMedia error: " + error);
  }
}
//关闭本地媒体流
function close_mediaStream(stream) {
  local_video.srcObject = null;
  remote_video.srcObject = null;
  if (stream) {
    stream.getTracks().forEach((track) => {
      track.stop();
    });
  }
  peer_connection?.close();
  peer_connection = null;
}

document.getElementById("leave").addEventListener("click", () => {
  if (!roomId) {
    alert("未加入任何房间");
    return;
  }
  do_leave();
});

document.getElementById("join").addEventListener("click", () => {
  roomId = document.getElementById("roomId").value;
  if (!roomId) {
    alert("请输入房间号");
    return;
  }
  // 开启摄像头
  openCamera(local_video);
  //切换显示模式
  changeSize("my_video");
});

// ---切换窗口大小---
document.querySelector("ol > li:last-child").addEventListener("click", (e) => {
  changeSize(e.target.id);
  // console.log(e.target);
});
function changeSize(id) {
  switch (id) {
    case "my_video":
      local_video.style = "width: 100%; height: 100%;z-index: 1";
      remote_video.style = "width: 25%; height: 25%;z-index: 2";
      break;
    case "anohter_video":
      local_video.style = "width: 25%; height: 25%;z-index: 2";
      remote_video.style = "width: 100%; height: 100%;z-index: 1";
      break;
  }
}

//---websocket---
class Connection {
  #socket;
  constructor(url) {
    this.#socket = new WebSocket(url);
    this.#on_open();
    this.#on_error();
    this.#on_close();
  }
  #on_open() {
    this.#socket.onopen = () => {
      console.log("client:连接成功");
    };
  }
  #on_error() {
    this.#socket.onerror = (err) => {
      console.log("连接失败:\n" + err);
    };
  }
  #on_close() {
    this.#socket.onclose = (code, reason) => {
      console.log("连接关闭:\n" + code);
    };
  }
  close() {
    this.#socket.close();
  }
  send(data) {
    this.#socket.send(data);
  }
  message(callback) {
    this.#socket.addEventListener("message", (data) => {
      callback(data);
    });
  }
}
// ---实例化websocket---
const ws = new Connection("ws://10.11.13.77:3000");

// 接收消息
ws.message((data) => {
  const json_msg = JSON.parse(data.data);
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
function handle_full(json) {
  alert(`房间${json.roomId}已满,请换一个房间`);
  close_mediaStream(local_stream);
  roomId = 0;
}
function handle_new_peer(json) {
  console.info("handle_new_peer,remoteUid" + json.remoteUid);
  remoteUid = json.remoteUid;
  do_offer(remoteUid);
}
function handle_resp_join(json) {
  console.info("handle_resp_join,remoteUid" + json.remoteUid);
  remoteUid = json.remoteUid;
  // do_offer(remoteUid);
}
function handle_impart(json) {
  console.log("server:" + json.msg);
}
function handle_peer_leave(json) {
  console.log("handle_peer_leave,remoteUid" + json.remoteUid);
  remoteUid = "";
  remote_video.srcObject = null;
  // close_mediaStream(remote_stream);
}
function handle_remote_offer(message) {
  console.log("handle_remote_offer");
  if (!peer_connection) {
    createPeerConnection();
  }
  const desc = JSON.parse(message.msg);
  peer_connection.setRemoteDescription(desc);
  do_answer();
}
function handle_remote_answer(message) {
  console.info("handle_remote_answer");
  const desc = JSON.parse(message.msg);
  peer_connection.setRemoteDescription(desc);
}
function handle_remote_candidate(message) {
  console.info("handle_remote_candidate");
  const json_msg = JSON.parse(message.msg);
  var candidateMsg = {
    sdpMLineIndex: json_msg.label,
    sdpMid: json_msg.id,
    candidate: json_msg.candidate,
  };
  var candidate = new RTCIceCandidate(candidateMsg);
  peer_connection.addIceCandidate(candidate).catch((err) => {
    console.log("addIceCandidate failed:" + err);
  });
}

// 主动加入房间
function do_join(roomId) {
  const JSON_MSG = {
    cmd: SINGNAL_TYPE_JOIN,
    roomId,
    uid: local_userId,
  };
  ws.send(JSON.stringify(JSON_MSG));
}
// 主动离开
function do_leave() {
  close_mediaStream(local_stream);
  const JSON_MSG = {
    cmd: SINGNAL_TYPE_LEAVE,
    roomId,
    uid: local_userId,
  };
  ws.send(JSON.stringify(JSON_MSG));
}
// offer
function do_offer() {
  if (!peer_connection) {
    createPeerConnection();
  }
  peer_connection
    .createOffer()
    .then(create_offer_send_message)
    .catch(handle_create_offer_error);
}

//answer
function do_answer() {
  peer_connection
    .createAnswer()
    .then(create_answer_send_message)
    .catch(handle_create_answer_error);
}
