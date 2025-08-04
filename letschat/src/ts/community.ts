import {
  deleteCommunityLikeRecord,
  doDeleteCommunityComment,
  doGetCommunityCommentList,
  doGetCommunityList,
  doGetCommunityMessageList,
  doGetUnreadCommunityList,
  doInsertCommunityComment,
  doInsertCommunityLikeRecord,
  doPublishComunity,
  doUpdateCommunityContentStateById,
  deleteCommunity
} from "../api/community";
// 发布社区
export const PublishComunity = async (
  PublishId: number,
  // AvatarUrl: string,
  // PublishName: string,
  Content: string,
  CreateDateUtc: string
) => {
  try {
    const data = await doPublishComunity({
      PublishId,
      // AvatarUrl,
      // PublishName,
      Content,
      CreateDateUtc,
    });
    if ((data as any).code === 200) {
      return { status: true, data: data.data };
    } else {
      return { status: false, data: "发布失败" };
    }
  } catch (error) {
    return { status: false, data: error };
  }
};
// 获取社区内容列表
export const GetCommunityList = async (
  pageIndex: number,
  pageSize: number,
  type: string,
  id?: number
) => {
  try {
    const data = await doGetCommunityList({
      id,
      pageIndex,
      pageSize,
      type
    });
    if ((data as any).code === 200) {
      return { status: true, data: data.data };
    } else {
      return { status: false, data: "获取失败" };
    }
  } catch (error) {
    return { status: false, data: error };
  }
};


// 发布评论
export const InsertCommunityComment = async (
  CommunityId: number,
  SendId: number,
  ReceiverId: number,
  ReceiverName: string,
  Content: string
) => {
  try {
    const data = await doInsertCommunityComment({
      communityId: CommunityId,
      sendId: SendId,
      receiverId: ReceiverId,
      receiverName: ReceiverName,
      content: Content,
    });
    if ((data as any).code === 200) {
      return { status: true, data: data.data };
    } else {
      return { status: false, data: "发布失败" };
    }
  } catch (error) {
    return { status: false, data: error };
  }
};

// 获取评论列表
export const GetCommunityCommentList = async (
  PublishId: number
) => {
  try {
    const data = await doGetCommunityCommentList({
      communityId:PublishId
    });
    if ((data as any).code === 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: "获取失败" };
  } catch (error) {
    return { status: false, data: error };
  }
};
export const doDeleteCommunity = async (
  id: string
) => {
  try {
    const data = await deleteCommunity({
      id
    });
    if ((data as any).code === 200) {
      return { status: true, data: data.data };
    } else return { status: false, data: "删除失败" };
  } catch(error) {
    return { status: false, data: error };
  }
}