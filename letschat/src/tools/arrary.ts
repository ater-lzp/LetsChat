// 判断数组中是否有某元素
export function isHave(arrary: any[], value: any) {
  for (const NewValue of arrary) {
    if (NewValue === value) return true;
  }
  return false;
}
//添加元素
export function add(arrary: any[], value: any) {
  if (!isHave(arrary, value)) arrary.push(value);
}
