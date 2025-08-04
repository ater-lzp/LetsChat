export default {
  //对端流
  remote_stream: null,
  //本地流
  local_stream: null,
  // 本地用户id
  local_userId: 0,
  // 对端用户id
  remoteUid: 0,
  // 房间id
  roomId: 0,
  // 通话类型:0音频,1视频
  type:0,
  // 视频dom
  local_video: null,
  // 对端视频dom
  remote_video: null,
  // rtc连接对象 peer
  peer_connection: null,
};

//stun/turn 服务器地址
export const stun_turn_url = "stunserver2024.stunprotocol.org:3478";
export const SINGNAL_TYPE_IMPART = "impart";
export const SINGNAL_TYPE_JOIN = "join"; //主动加入房间
export const SINGNAL_TYPE_RESP_JOIN = "resp-join"; //告诉加入者对方是谁
export const SINGNAL_TYPE_FULL = "room-full"; //告诉加入者房间已满
export const SINGNAL_TYPE_LEAVE = "leave"; //主动离开房间
export const SINGNAL_TYPE_NEW_PEER = "new-peer"; //有人加入时，通知已经加入房间的人
export const SINGNAL_TYPE_PEER_LEAVE = "peer-leave"; //有人离开时，通知在房间里的人
export const SINGNAL_TYPE_OFFER = "offer"; //offer发送offer给对端peer
export const SINGNAL_TYPE_ANSWER = "answer"; //answer发送offer给对端peer
export const SINGNAL_TYPE_CANDIDATE = "candidate"; //candidate发送candidate给对端peer
