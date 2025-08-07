// 日期格式化工具函数
export const pad = (num: number): string => {
  return num.toString().padStart(2, "0");
};

// 日期格式化
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
}

// 获取一年后的日期
export const getNextYearDate = (date: Date): Date => {
  const nextYear = date.getFullYear() + 1;
  const year = nextYear.toString();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return new Date(`${year}-${month}-${day}`);
}