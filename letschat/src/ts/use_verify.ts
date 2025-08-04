import { checkToken } from "../api/user";
export async function isLogin(): Promise<boolean> {
  const id = localStorage.getItem("id");
  const token = localStorage.getItem("token");
  if (token) {
    const data = await checkToken({ id, token });
    return (data as any).code === 200;
  } else return false;
}
