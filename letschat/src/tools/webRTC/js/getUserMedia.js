import config from "./config.js";
import { do_join, do_leave } from "./do_function.js";
//---获取媒体---
async function openCamera(dom) {
  try {
    console.log({
      video: !config.type? false: {width: { min: 1024, ideal: 1280, max: 1920 },height: { min: 576, ideal: 720, max: 1080 },},
      audio: true,
    });
    
    config.local_stream = await navigator.mediaDevices.getUserMedia({
      video: !config.type? false: {width: { min: 1024, ideal: 1280, max: 1920 },height: { min: 576, ideal: 720, max: 1080 },},
      audio: true,
    });
    //加入房间
    do_join(config.roomId);
    dom.srcObject = config.local_stream;
    config.remote_stream = config.local_stream;
  } catch (error) {
    console.log("getUserMedia error: " + error);
  }
}
//关闭本地媒体流
export function close_mediaStream(stream) {
  config.local_video.srcObject = null;
  config.remote_video.srcObject = null;
  if (stream) {
    stream.getTracks().forEach((track) => {
      track.stop();
    });
  }
  config.peer_connection?.close();
  config.peer_connection = null;
}

/**
 * 实例化监听
 * @param {Object} parmes roomId 输入框id, my_video 本地视频窗口dom, my_video_id 本地视频窗口id, anohter_video_id 对端视频窗口id, root 根标签
 */
export function listen(parmes) {
  const { roomId, my_video, my_video_id, anohter_video_id, root } = parmes;
  const handle_click_join = () => {
    config.roomId = roomId;
    if (!config.roomId) {
      console.log("没有房间号");
      return;
    }
    // 开启摄像头
    openCamera(config.local_video);
    //切换显示模式
    changeSize(my_video);
  };

  const handle_click_leave = () => {
    if (!config.roomId) {
      alert("未加入任何房间");
      return;
    }
    do_leave();
  };

  // document.getElementById("leave").addEventListener("click", );

  // document.getElementById("join").addEventListener("click", );

  // ---切换窗口大小---
  root.querySelector(" ol > li:last-child").addEventListener("click", (e) => {
    changeSize(e.target.id);
    // console.log(e.target);
  });
  function changeSize(id) {
    switch (id) {
      case my_video_id:
        config.local_video.style = "width: 100%; height: 100%;z-index: 1";
        config.remote_video.style = "width: 25%; height: 25%;z-index: 2";
        break;
      case anohter_video_id:
        config.local_video.style = "width: 25%; height: 25%;z-index: 2";
        config.remote_video.style = "width: 100%; height: 100%;z-index: 1";
        break;
    }
  }
  return {
    handle_click_join,
    handle_click_leave,
  };
}
