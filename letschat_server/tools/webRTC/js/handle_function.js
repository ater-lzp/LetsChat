const { WebRTCMap } = require("./webRTCMap");
const SINGNAL_TYPE_RESP_JOIN = "resp-join"; //告诉加入者对方是谁
const SINGNAL_TYPE_FULL = "room-full"; //告诉加入者房间已满
const SINGNAL_TYPE_NEW_PEER = "new-peer"; //有人加入时，通知已经加入房间的人
const SINGNAL_TYPE_PEER_LEAVE = "peer-leave"; //有人离开时，通知在房间里的人
//实例化map
const room_table_map = new WebRTCMap();
class Client {
  conn;
  roomId;
  uid;
  constructor(uid, conn, roomId) {
    this.conn = conn;
    this.roomId = roomId;
    this.uid = uid;
  }
}
module.exports = {
  // 处理join
  handle_join(message, conn) {
    const { roomId, uid } = message;
    // 获取房间map
    let room_map = room_table_map.get(roomId);
    if (!room_map) {
      //没有，创建一个map
      room_map = new WebRTCMap();
      // 放入map
      room_table_map.put(roomId, room_map);
    }
    if (room_map.size() >= 2) {
      console.error("roomId为:" + roomId + "的房间已满");
      conn.emit(
        "call-server",
        JSON.stringify({ cmd: SINGNAL_TYPE_FULL, roomId })
      );
      return;
    }
    const client = new Client(uid, conn, roomId);
    room_map.put(uid, client);
    //判断房间是否有人
    if (room_map.size()) {
      //房间有人,通知对方有新人加入
      const clients = room_map.getEntrys();
      clients.forEach((client) => {
        const remoteUid = client.key;
        if (remoteUid != uid) {
          // 通知其他用户有新人加入
          let json_msg = { cmd: SINGNAL_TYPE_NEW_PEER, remoteUid: uid };
          client.value.conn.emit("call-server", JSON.stringify(json_msg));
          // 告诉新用户房间里有谁
          json_msg = { cmd: SINGNAL_TYPE_RESP_JOIN, remoteUid };
          conn.emit("call-server", JSON.stringify(json_msg));
        }
      });
    }
  },
  // 处理离开
  handle_leave(message) {
    const { roomId, uid } = message;
    // 获取房间map
    let room_map = room_table_map.get(roomId);
    if (!room_map) return;
    // 移除房间map
    room_map.remove(uid);
    // 判断房间是否还有人
    if (!room_map.size()) return;
    // 通知房间内其他人
    const clients = room_map.getEntrys();
    clients.forEach((client) => {
      const remoteUid = client.key;
      if (remoteUid != uid) {
        // 通知其他用户有人离开
        let json_msg = { cmd: SINGNAL_TYPE_PEER_LEAVE, remoteUid: uid };
        client.value.conn.emit("", JSON.stringify(json_msg));
      }
    });
  },
  // 处理offer
  handle_offer(message) {
    const { roomId, uid, remoteUid } = message;
    const room_map = room_table_map.get(roomId);
    console.log(
      `handle_offer uid:${uid} transfer offer to remoteUid:${remoteUid}`
    );
    if (!room_map) {
      console.log("handle_offer roomId:" + roomId + "not find");
      return;
    }
    if (!room_map.get(uid)) {
      console.error("handle_offer uid:" + uid + "not find");
      return;
    }
    const remote_client = room_map.get(remoteUid);
    if (remote_client) {
      remote_client.conn.emit("call-server", JSON.stringify(message));
      return;
    } else {
      console.error("handle_offer remoteUid:" + remoteUid + "not find");
    }
  },
  //处理answer
  handle_answer(message) {
    const { roomId, uid, remoteUid } = message;
    const room_map = room_table_map.get(roomId);
    console.log(
      `handle_answer uid:${uid} transfer offer to remoteUid:${remoteUid}`
    );
    if (!room_map) {
      console.log("handle_answer roomId:" + roomId + "not find");
      return;
    }
    if (!room_map.get(uid)) {
      console.error("handle_answer uid:" + uid + "not find");
      return;
    }
    const remote_client = room_map.get(remoteUid);
    if (remote_client) {
      remote_client.conn.emit("call-server", JSON.stringify(message));
      return;
    } else {
      console.error("handle_answer remoteUid:" + remoteUid + "not find");
    }
  },
  //处理candidate
  handle_candidate(message) {
    const { roomId, uid, remoteUid } = message;
    const room_map = room_table_map.get(roomId);
    console.log(
      `handle_candidate uid:${uid} transfer offer to remoteUid:${remoteUid}`
    );
    if (!room_map) {
      console.log("handle_candidate roomId:" + roomId + "not find");
      return;
    }
    if (!room_map.get(uid)) {
      console.error("handle_candidate uid:" + uid + "not find");
      return;
    }
    const remote_client = room_map.get(remoteUid);
    if (remote_client) {
      remote_client.conn.emit("call-server", JSON.stringify(message));
      return;
    } else {
      console.error("handle_candidate remoteUid:" + remoteUid + "not find");
    }
  },
};
