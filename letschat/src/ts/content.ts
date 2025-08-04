import { getContentBySendId } from "../api/content";
export const getContent = async (id: number,pageIndex:number, pageSize:number) => {
  try {
    const data = await getContentBySendId({sendId:id,pageIndex,pageSize});
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else {
      return { status: false, data: null };
    }
  } catch (error) {
    return { status: false, data: error };
  }
};
