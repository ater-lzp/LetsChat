import {
  login,
  register,
  getUserById,
  userList,
  searchUserByKeword,
  doRequestUser,
  doGetRequestUser,
  doAddFriend,
  sendVerificationCode,
  checkVerificationCode,
  deleteUser,
  forbidUser,
  updateUser
} from "../api/user";
import type { responseType } from "./type";
export const do_login = async (
  email: string,
  password: string
): Promise<responseType> => {
  try {
    const data = await login({
      email,
      password,
    });
    if ((data as any).code == 200) {
      const { myInfo, token } = data.data;
      if (email !== "admin") {
        localStorage.setItem("token", token);
        localStorage.setItem("id", myInfo.Id);
      }
      return { status: true, data: myInfo };
    } else {
      return { status: false, data: null };
    }
  } catch (error) {
    return { status: false, data: error };
  }
};

export const do_signUp = async (
  email: string,
  password: string,
  nickName: string,
  name: string
): Promise<responseType> => {
  try {
    const data = await register({
      email,
      name,
      nickName,
      password,
    });
    if ((data as any).code == 200) {
      return { status: true, data: data.message };
    } else return { status: false, data: data.message };
  } catch (error) {
    return { status: false, data: error };
  }
};
export const getuserInfo = async (id: number): Promise<responseType> => {
  try {
    const data = await getUserById({ id });
    if ((data as any).code == 200) {
      return { status: true, data: data.data[0] };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};

export const getUserList = async (
  pageIndex: number,
  pageSize: number,
  type:string,
  id?: number
): Promise<responseType> => {
  try {
    const data = await userList({ id, pageIndex, pageSize,type });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};

// 搜索用户
export const searchUser = async (keyword: string): Promise<responseType> => {
  try {
    const data = await searchUserByKeword({ keyword });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};

//发起好友请求
export const requestUser = async (
  id: number,
  remoteid: number,
  content: string,
  mark: string
): Promise<responseType> => {
  try {
    const data = await doRequestUser({ id, remoteid, content, mark });
    if ((data as any).code == 200) {
      return { status: true, data: data.message };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};

// 获取好友请求
export const getRequestUser = async (id: number) => {
  try {
    const data = await doGetRequestUser({ id });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};
// 添加好友
export const AddFriend = async (
  id: number,
  remoteid: number,
  requestId: number,
  mark: string = "",
  remote_mark: string = ""
) => {
  try {
    const data = await doAddFriend({
      id,
      remoteid,
      requestId,
      mark,
      remote_mark,
    });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};
export const sendCode = async (email: string, timestamp: string) => {
  try {
    const data = await sendVerificationCode({ email, timestamp });
    if ((data as any).code == 200) {
      return { status: true, data: data.message };
    } else return { status: false, data: data.message };
  } catch (error) {
    return { status: false, data: error };
  }
};
export const checkVerityCode = async (
  verityCode: string,
  timestamp: string
) => {
  try {
    const data = await checkVerificationCode({
      verificationCode: verityCode,
      timestamp,
    });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};
export const doUpdateUser = async (
  email: string,
  name: string,
  nickName: string,
  personalitySign: string,
  region: string,
  avatar: string
) => {
  try {
    const data = await updateUser({
      email,
      name,
      nickName,
      personalitySign,
      region,
      avatar,
    });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};
// 删除好友
export const doDeleteUser = async (id: number, remoteid: number) => {
  try {
    const data = await deleteUser({ id, remoteid });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
};

export const doForbidUser = async (id: string, forbid: string) => {
  try {
    const data = await forbidUser({ id, forbid });
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: null };
  } catch (error) {
    return { status: false, data: error };
  }
}
