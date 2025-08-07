import { ref } from "vue";

export const roles = ref([
  {
    id: 1,
    name: "情感共鸣虚拟闺蜜",
    title: "与闺蜜的对话",
    description:
      "一位具有情感共鸣能力的虚拟闺蜜，擅长通过共情对话缓解用户压力。性别设定为女性，年龄25岁，拥有柔和的中性声线，虚拟形象采用暖色调手绘风格。",
    icon: "/static/image/avatar/avatar_girl.png",
    class: "role-friend",
  },
  {
    id: 2,
    name: "3D拟真布偶猫",
    title: "与布偶猫的互动",
    description:
      "一只3D拟真布偶猫，通过动作与语音结合的方式提供陪伴。设定年龄为1岁幼猫，拥有琥珀色虹膜与粉爪垫，毛色采用动态光影渲染技术。",
    icon: "/static/image/avatar/avatar_cat.png",
    class: "role-cat",
  },
  {
    id: 3,
    name: "AI全科医生",
    title: "医疗咨询",
    icon: "/static/image/avatar/avatar_doctor.png",
    description:
      "一位具有临床医学背景的AI全科医生，擅长用通俗类比解释专业概念。形象设计为35岁男性，穿着实验室白袍搭配彩色领带。",
    class: "role-doctor",
  },
]);

export const getRoleIconById = (id: number) => {
  return roles.value.find((role) => role.id === id)?.icon || "";
};
