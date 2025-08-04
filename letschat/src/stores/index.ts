import { reactive, ref, Ref } from "vue";
import { host, port } from "../assets/config.json";
import { defineStore } from "pinia";
import { getHistorySession } from "../ts/historySession";
import { getContent } from "../ts/content";
import { getuserInfo, getUserList, getRequestUser } from "../ts/user";
import type { responseType, user } from "../ts/type";
import { io } from "socket.io-client";
import { GetCommunityList, GetCommunityCommentList } from "../ts/community";
import Conversition from "../class/Conversition";
import { ElMessage } from "element-plus";
// 添加一个 persist 配置对象
// const persist = {
//   enabled: true,
//   strategies: [
//     {
//       key: "main",
//       storage: localStorage,
//       paths: ["impart"], // 指定要持久化的状态
//     },
//   ],
// };
export const useCounterStore = defineStore(
  "main",
  () => {
    // 个人id
    const Id: Ref<number> = ref(0);
    // 时间戳
    let NoCode = Date.now();
    // 通知音频
    const impart = reactive({
      playAudio: true,
      audio: null,
      notice_url: "/audio/厚重.mp3",
      ringtones_url: "/audio/手机震动.mp3",
      url: "",
    });
    // 配置项
    const Options = reactive<{
      active_tab: any;
      message_dom: HTMLElement | null;
      currentRemoteId: number;
      isCall: boolean;
      remoteInfo: any;
      dialogTableVisible: boolean;
      roomId: string;
      remoteId: number;
      callType: number;
      ctl: number;
      isConnected: boolean;
      isRead: boolean;
    }>({
      active_tab: null, // 侧栏激活的tab
      message_dom: null, //聊天面dom
      currentRemoteId: 0, //当前聊天的对端id
      // 通话
      isCall: false, //来电显示
      remoteInfo: null, //当前聊天的对端信息
      dialogTableVisible: false, //控制聊天界面
      roomId: "", //房间id
      remoteId: 0,
      callType: 0,
      ctl: 0, //0：显示视频，1：接听
      isConnected: false, //是否接通
      isRead: true, // 社区消息是否已读
    });
    // 个人信息
    const info = {
      Id: 0,
      Name: "",
      NickName: "",
      PersonalitySign: "",
      Mobile: "",
      Region: "",
      Avatar: "",
      Email: "",
      OutTradeNo: "",
      NoCode: "",
      OnlineState: false,
    };
    const userInfo = ref<user>(info);

    // 配置项
    const config = reactive({
      historySession: {
        pageIndex: 1,
        pageSize: 10,
      },
      contentSession: {
        pageIndex: 1,
        pageSize: 30,
      },
      userListConfig: {
        pageIndex: 1,
        pageSize: 10,
      },
      communityConfig: {
        pageIndex: 1,
        pageSize: 10,
      },
      commentConfig: {
        pageIndex: 1,
        pageSize: 50,
      },
    });
    // 用户列表
    const userList = reactive<user[]>([]);
    // 会话内容列表
    const contentList = reactive<Conversition[]>([]);
    // 历史会话列表
    const historyList = reactive<user[]>([]);
    // 好友列表
    const friendList = reactive<user[]>([]);
    // 好友申请列表
    const requestFriendList = reactive<any[]>([]);
    // 社区列表
    const communityList = reactive<any[]>([]);
    // socket实例
    const socket = ref<any>(null);

    // methods

    function LogOut() {
      // 清空浏览器存储
      window.localStorage.removeItem("id");
      window.localStorage.removeItem("token");
      window.localStorage.removeItem("main");
      // 清空用户信息
      userInfo.value = info;
      Id.value = 0;
      // 清空数据列表
      clear(userList);
      clear(contentList);
      clear(historyList);
      clear(friendList);
      clear(requestFriendList);
      window.location.reload();
    }

    // 清空数组
    function clear(arr: any[]) {
      while (arr.length) {
        arr.pop();
      }
    }

    // 初始化socket
    function initSocket() {
      socket.value = io(`http://${host}:${port}`);
      if (!socket.value) return;
      socket.value.on("connect", () => {
        console.log("socket.io 连接成功");
        socket.value.emit("joinChat", {
          SendId: userInfo.value.Id,
          SendName: userInfo.value.Name,
          ReviceId: -1,
          ReviceName: "",
          NoCode,
        });
      });
      socket.value.on("disconnect", () => {
        console.log("连接已断开");
      });
      // 来电
      socket.value.on("call", (data: any) => {
        const { remoteId, roomId, callType } = data;
        // 通知音
        Options.roomId = roomId;
        Options.callType = callType;
        Options.ctl = 1;
        Options.remoteInfo = friendList.filter(
          (x: user) => x.Id == remoteId
        )[0];
        Options.isCall = true;
        toPlayAudio(impart.ringtones_url, true);
      });

      // 挂断
      socket.value.on("reject", (data: any) => {
        if (Options.ctl == 1 || Options.isConnected) {
          ElMessage.info("对方已挂断");
        }
        if (Options.ctl == 0 && !Options.isConnected) {
          ElMessage.info("对方已拒绝");
        }
        Options.isConnected = false;
        Options.isCall = false;
        Options.dialogTableVisible = false;
        (impart.audio as unknown as HTMLAudioElement)?.pause();
      });

      // 接通
      socket.value.on("accept", (data: any) => {
        stop();
        Options.isConnected = true;
      });

      //修改信息状态,信息发送成功设为1
      socket.value.on("changMsgState", (data: any) => {
        contentList.map((x: Conversition) => {
          if (x.NoCode != null && x.NoCode == data.NoCode) {
            x.State = 1;
          }
        });
      });
      // 添加好友成功对端触发
      socket.value.on("addFriend", (data: any) => {
        friendList.push(data);
      });
      // 发送好友申请成功对端后触发
      socket.value.on("requestFriend", (data: any) => {
        requestFriendList.push(data);
      });
      // 新增会话
      socket.value.on("insertSession", (data: any) => {
        historyList.push(data);
      });
      // 加入会话成功
      socket.value.on("joinSuccess", (data: any) => {
        userInfo.value.OnlineState = true;
        // store.conversitionList = data.conversition;
      });
      // 接收朋友圈帖子
      socket.value.on("sendCommunity", (data: any) => {
        communityList.unshift(data);
        // 播放提示音
        console.log(Options.active_tab.__name);
        
        if (Options.active_tab.__name != "Community") {
          Options.isRead = false;
          toPlayAudio(impart.notice_url);
        } else Options.isRead = true;
      });
      // 接收评论
      socket.value.on("sendComment", (data: any) => {
        const { CommunityId } = data;
        for (const item of communityList) {
          if (item.Id == CommunityId) {
            item.CommentList.push(data);
            break;
          }
        }
        // 播放提示音
        if (Options.active_tab.__name != "Community") {
          Options.isRead = false;
          toPlayAudio(impart.notice_url);
        } else Options.isRead = true;
      });
      //接收信息
      socket.value.on("reviceMsg", (data: any) => {
        // 当对端聊天为当前聊天窗口时，直接修改为已读状态
        if (Options.currentRemoteId == data.SendId) {
          data.ReadFlag = "1";
          updateReadFlag({ ReciverId: getId(), SendId: data.SendId });
        }
        if (data.ReadFlag != "1") {
          // 播放提示音
          toPlayAudio(impart.notice_url);
        }
        // 添加至会话内容列表
        contentList.push(data);
      });
      // 通过好友认证时显示好友信息
      socket.value.on("userInfo", (data: any) => {
        friendList.push(data);
      });
      //多设备在线时，强制旧设备下线
      socket.value.on("squeezeOut", (data: any) => {
        if (data.noCode == NoCode) {
          // 退出登录
          alert("账户在其他地方登陆，会话已断开");
          LogOut();
        }
      });
    }
    // 播放提示音
    function toPlayAudio(url: string, loop: boolean = false) {
      if (!impart.audio) return;
      if (!impart.playAudio) return;
      impart.url = url;
      try {
        (impart.audio as HTMLAudioElement).currentTime = 0;
        (impart.audio as HTMLAudioElement).loop = loop;
        setTimeout(() => {
          (impart.audio as unknown as HTMLAudioElement)
            .play()
            .catch((error) => {
              console.error("播放音频失败:", error);
            });
        }, 100); // 延迟0毫秒
      } catch (error) {
        console.log(error);
      }
    }
    function stop() {
      (impart.audio as unknown as HTMLAudioElement).pause();
    }
    // 修改已读状态
    function updateReadFlag(data: any) {
      socket.value?.emit("changeMsgRead", data);
    }
    // 发送消息
    function doSendMessage(data: any) {
      socket.value?.emit("sendMsg", data);
    }
    /**
     * 获取好友列表
     */
    async function getFriendList() {
      const id = Number(localStorage.getItem("id"));
      try {
        const data = await getUserList(
        
          config.userListConfig.pageIndex,
          config.userListConfig.pageSize,
          "friend",
          id
        );
        if (data.status) {
          friendList.push(...data.data);
        } else console.log("获取好友列表失败");
      } catch (error) {
        console.log(error);
      }
    }
    // 根据id获取好友信息
    const getFriend = (remoteId: number) => {
      let temp: any = "";
      for (const item of friendList) {
        if (item.Id == remoteId) {
          temp = item;
          break;
        }
      }
      return temp;
    };

    /**
     * 获取用户信息
     */
    async function getInfo() {
      const id = Number(localStorage.getItem("id"));
      try {
        const data: responseType = await getuserInfo(id);
        if (data.status) {
          setId(id);
          setUserInfo(data.data);
        }
      } catch (error) {
        console.log(error);
      }
    }
    /**
     * 获取历史会话列表
     */
    async function getSessionList() {
      try {
        const data = await getHistorySession(
          getId(),
          config.historySession.pageIndex,
          config.historySession.pageSize
        );
        if (data.status) {
          historyList.push(...data.data);
          if (data.data.length == config.historySession.pageSize) {
            config.historySession.pageIndex += 1;
            getSessionList();
          }
        } else console.log("获取失败");
      } catch (error) {
        console.log(error);
      }
    }
    // 获取社区列表
    const getCommunityList = async () => {
      try {
        const res = await GetCommunityList(
          config.communityConfig.pageIndex,
          config.communityConfig.pageSize,
          'friend',
          getId()
        );
        if (res.status) {
          for (const item of res.data) {
            const res2 = await GetCommunityCommentList(item.Id);
            if (res2.status) {
              item.CommentList = res2.data;
              communityList.push(item);
            }
          }
          if (res.data.length == config.communityConfig.pageSize) {
            config.communityConfig.pageIndex += 1;
            getCommunityList();
          }
        } else console.log("获取失败");
      } catch (error) {
        console.log(error);
      }
    };
    // 获取好友申请列表
    const getRequestFriendList = async () => {
      const res = await getRequestUser(getId());
      requestFriendList.push(...res.data);
    };

    /**
     * 获取历史消息列表
     */
    async function getHistoryContent() {
      try {
        const data = await getContent(
          getId(),
          config.contentSession.pageIndex,
          config.contentSession.pageSize
        );
        if (data.status) {
          contentList.push(...data.data);
          if (data.data.length == config.contentSession.pageSize) {
            config.contentSession.pageIndex += 1;
            getHistoryContent();
          }
        } else console.log("获取失败");
      } catch (error) {
        console.log(error);
      }
    }

    const getId = () => {
      return Id.value;
    };
    const getUserInfo = () => {
      return userInfo.value;
    };
    const setUserInfo = (data: any) => {
      userInfo.value = data;
    };
    const setId = (id: number) => {
      Id.value = id;
    };
    return {
      userList,
      contentList,
      historyList,
      config,
      socket,
      friendList,
      Options,
      impart,
      requestFriendList,
      communityList,
      stop,
      toPlayAudio,
      LogOut,
      doSendMessage,
      updateReadFlag,
      setUserInfo,
      setId,
      getId,
      getUserInfo,
      getSessionList,
      getInfo,
      getHistoryContent,
      initSocket,
      getFriendList,
      getFriend,
      getRequestFriendList,
      getCommunityList,
    };
  },
  {
    persist: [
      {
        pick: ["impart"],
        storage: localStorage,
      },
    ],
  }
);
