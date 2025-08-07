<template>
  <view class="calendar">
    <!-- 日历头部 -->
    <view class="calendar-header">
      <view class="header-left">
        <icon @click="prevMonth" class="iconfont icon-left prev-btn"></icon>
      </view>
      <view class="header-center">
        <picker
          mode="date"
          fields="month"
          :value="currentDate"
          @change="handleDateChange"
        >
          <text>{{ currentYear }}年{{ currentMonth + 1 }}月</text>
        </picker>
      </view>
      <view class="header-right">
        <icon @click="nextMonth" class="iconfont icon-right next-btn"></icon>
      </view>
    </view>

    <!-- 星期表头 -->
    <view class="calendar-weeks">
      <text v-for="week in weeks" :key="week" class="week-item">{{
        week
      }}</text>
    </view>

    <!-- 日期格子 -->
    <view class="calendar-days">
      <view
        v-for="(day, index) in days"
        :key="index"
        class="day-item"
        :class="{
          'other-month': !day.currentMonth,
          today: day.isToday,
          selected: day.isSelected && selectedDay.day === day.day,
        }"
        @click="selectDay(day)"
      >
        <text>{{ day.day }}</text>
        <!-- 日程标记 -->
        <view v-if="day.schedules?.length > 0" class="schedule-dot"></view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { pad } from "@/utils/util";
const props = defineProps({
  schedules: {
    type: Object,
    default: () => {
      return {
        year: 2025,
        month: 5,
        days: [
          {
            date: "2025-05-09",
            mood_score: 5,
            moods: [
              {
                count: 2,
                score: 5,
                mood_id: "1",
              },
              {
                count: 2,
                score: 5,
                mood_id: 1,
              },
            ],
            behavior_count: 4,
            record_count: 2,
          },
        ],
      };
    },
  },
});

// 星期表头
const weeks = ["日", "一", "二", "三", "四", "五", "六"];

// 当前选中的日期
const currentDate = ref(new Date().toISOString().split("T")[0]);

// 计算当前年份
const currentYear = computed(() => {
  return new Date(currentDate.value).getFullYear();
});

// 计算当前月份（0-11）
const currentMonth = computed(() => {
  return new Date(currentDate.value).getMonth();
});

const days = ref<any>([]);

// 更新月份数据的方法
const updateMonthDays = () => {
  const date = new Date(currentDate.value);
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const firstDayWeek = firstDay.getDay();

  const newDays = [];

  // 补充上个月的日期
  for (let i = 0; i < firstDayWeek; i++) {
    const prevDate = new Date(year, month, -i);
    newDays.unshift({
      day: prevDate.getDate(),
      month: month,
      year,
      date: `${year}-${pad(month)}-${pad(prevDate.getDate())}`,
      currentMonth: false,
      isToday: false,
      isSelected: false,
      schedules: getSchedulesForDate(prevDate),
    });
  }

  // 添加当月日期
  const today = new Date();
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const currentDate = new Date(year, month, i);
    newDays.push({
      day: i,
      month: month + 1,
      year,
      date: `${year}-${pad(month + 1)}-${pad(i)}`,
      currentMonth: true,
      isToday:
        today.getFullYear() === year &&
        today.getMonth() === month &&
        today.getDate() === i,
      isSelected: false,
      schedules: getSchedulesForDate(currentDate),
    });
  }

  // 补充下个月的日期
  const remainingDays = 42 - newDays.length;
  for (let i = 1; i <= remainingDays; i++) {
    const nextDate = new Date(year, month + 1, i);
    newDays.push({
      day: i,
      month: month + 2,
      year,
      date: `${year}-${pad(month + 2)}-${pad(i)}`,
      currentMonth: false,
      isToday: false,
      isSelected: false,
      schedules: getSchedulesForDate(nextDate),
    });
  }

  days.value = newDays;
};

// 获取指定日期的日程
const getSchedulesForDate = (date: Date) => {
  const dateStr = `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
  return props.schedules.days?.filter((schedule) => schedule?.date === dateStr);
};

// 切换到上个月
const prevMonth = () => {
  const date = new Date(currentDate.value);
  date.setMonth(date.getMonth() - 1);
  currentDate.value = date.toISOString().split("T")[0];
  updateMonthDays();
};

// 切换到下个月
const nextMonth = () => {
  const date = new Date(currentDate.value);
  date.setMonth(date.getMonth() + 1);
  currentDate.value = date.toISOString().split("T")[0];
  updateMonthDays();
};

// 日期选择器改变事件
const handleDateChange = (e: any) => {
  currentDate.value = e.detail.value;
};
const emit = defineEmits(["selectDay"]);
// 选中的日期
const selectedDay = ref();
// 选择日期的方法
const selectDay = (day: any) => {
  if (day.currentMonth) {
    day.isSelected = true;
    selectedDay.value = day;
  }
  emit("selectDay", day);
};

watch(
  () => props.schedules,
  (newVal) => {
    updateMonthDays();
  },
  {
    immediate: true,
    deep: true,
  }
);
// 初始化
onMounted(() => {
  updateMonthDays();
});
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";

.calendar {
  background-color: #fff;
  padding: 20rpx;

  .calendar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12rpx;

    .header-center {
      font-size: 32rpx;
      font-weight: bold;
    }
    .iconfont {
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }

  .calendar-weeks {
    display: flex;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #eee;

    .week-item {
      flex: 1;
      text-align: center;
      font-size: 28rpx;
      color: #666;
    }
  }

  .calendar-days {
    display: flex;
    flex-wrap: wrap;

    .day-item {
      width: calc(100% / 7);
      height: 85rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 28rpx;
      position: relative;

      &.other-month {
        color: #ccc;
      }

      &.today {
        background-color: #f0f0f0;
      }

      &.selected {
        background-color: #f0f0f0;
        border-radius: 8rpx;
      }

      .schedule-dot {
        position: absolute;
        left: 50%;
        bottom: 10rpx;
        transform: translateX(-50%);
        display: flex;
        justify-content: center;
        gap: 4rpx;
        margin-top: 4rpx;
        width: 12rpx;
        height: 12rpx;
        border-radius: 50%;
        background-color: $primary-color;
      }
    }
  }
}
</style>
