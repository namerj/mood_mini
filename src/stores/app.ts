import { defineStore } from "pinia";

export const useAppStore = defineStore("app", {
  state: () => ({
    theme: "light",
    code: "",
    userid: "",
    nickname: "李慕婉",
    gender: "female",
    age: 28,
    pregnancy_weeks: 22,
    interests: [] as Array<string>,
    showGuideRecord: true,
    session: {
      session_id: -1,
      title: "",
      ai_role: -1,
      ai_role_name: "",
    },
  }),
  actions: {
    initTheme() {},
    toggleTheme() {},
    setTheme(theme: string) {
      this.theme = theme;
    },
    setCode(code: string) {
      this.code = code;
    },
    setUserId(id: string) {
      this.userid = id;
    },
    setNickName(nickname: string) {
      this.nickname = nickname;
    },
    setGender(gender: string) {
      this.gender = gender;
    },
    setAge(age: number) {
      this.age = age;
    },
    setPregnancyWeeks(weeks: number) {
      this.pregnancy_weeks = weeks;
    },
    setInterests(interests: string[]) {
      this.interests = interests;
    },
    setShowGuideRecord(show: boolean) {
      this.showGuideRecord = show;
    },
    setSession(session: any) {
      this.session = { ...this.session, ...session };
    },
  },
});
