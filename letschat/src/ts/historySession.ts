import { useCounterStore } from "../stores/index";

import {
  getHistorySessionById,
  insertHistorySession,
} from "../api/historySession";
// 获取历史会话
export const getHistorySession = async (
  id: number,
  pageIndex: number,
  pageSize: number
) => {
  try {
    const data = await getHistorySessionById({ id, pageIndex, pageSize });
    if ((data as any).code === 200) {
      return { status: true, data: data.data };
    } else {
      return { status: false, data: "获取失败" };
    }
  } catch (error) {
    return { status: false, data: error };
  }
};
// 删除历史会话
// 新增历史会话

export const addHistorySession = async (data: any) => {
  try {
    const res = await insertHistorySession(data);
    if ((res as any).code === 200) {
      return { status: true, data: res.data };
    } else {
      return { status: false, data: "新增失败" };
    }
  } catch (error) {
    return { status: false, data: error };
  }
};

// 插入会话
export async function insertSession(session: any) {
  const { getId, historyList, Options } = useCounterStore();
  // 查找
  function findIndex(data: any) {
    let index = -1;
    historyList.forEach((item: any, i: number) => {
      if (item.Id === data.Id) index = i;
    });
    return index;
  }
  try {
    const {
      Id: formId,
      Name,
      NickName,
      PersonalitySign,
      Mobile,
      Region,
      Avatar,
      Email,
    } = session;
    const data = await addHistorySession({
      formId,
      name: Name,
      nickName: NickName,
      personalitySign: PersonalitySign,
      mobile: Mobile,
      region: Region,
      avatar: Avatar,
      email: Email,
      byId: getId(),
    });
    if (data.status) {
      // 插入联系人列表
      if (findIndex(data.data) == -1) console.log(data.data);
      if (!historyList.filter((item) => item.FormId == session.Id).length) {
        historyList.push(data.data);
      } // 切换至消息页
      Options.message_dom?.click();
      // 显示消息
      Options.currentRemoteId = data.data.FormId;
    } else console.log(data.data);
  } catch (error) {
    console.log(error);
  }
}
