import { uploadFile } from "../api/common";
export async function useUploadFile(files: any[]) {
  for (let index = 0; index < files.length; index++) {
    if (files[index].size > 1024 **3*2) {
      return { status: false, data: "文件大小不能超过2GB" };
    }
  }
  try {
    const formData = new FormData();
    files.forEach((file: any) => {
      formData.append("file", file);
    });
    const data = await uploadFile(formData);
    if ((data as any).code == 200) {
      return { status: true, data: data.data };
    } else {
      return { status: false, data: null };
    }
  } catch (error) {
    return { status: false, data: error };
  }
}
