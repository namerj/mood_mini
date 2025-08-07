<template>
  <view class="home-container">
    <!-- 欢迎卡片 -->
    <!-- <MoodCard></MoodCard> -->
    <view class="timeline-container">
      <view class="header">
        <text class="title">孕期拾光</text>
      </view>
      <view class="content">
        <view class="time-line">
          <template v-if="records.length">
            <view v-for="(record, index) in records" :key="record.record_id" class="time-line-item">
              <!-- 时间节点 -->
              <view class="time-node">
                <text class="date">{{ record.date }}</text>
                <view class="dot"></view>
              </view>

              <!-- 内容卡片 -->
              <view class="content-card">
                <view class="mood-tags">
                  <view v-for="mood in record.moods" :key="mood.mood_id" class="tag">
                    <image v-if="mood.icon_url" :src="mood.icon_url" class="icon"></image>
                    <text class="text">
                      {{ mood.name }} ×{{ mood.count }}
                    </text>
                  </view>
                </view>
                <view v-if="record.behaviors.length" class="behavior-tags">
                  <view v-for="behavior in record.behaviors" :key="behavior.behavior_id" class="tag">
                    <image v-if="behavior.icon_url" class="icon" :src="behavior.icon_url" alt="" srcset="" />
                    {{ behavior.name }}
                  </view>
                </view>
                <view v-if="record.notes" class="notes">
                  {{ record.notes }}
                </view>
              </view>
            </view>
          </template>
          <view v-else class="empty-tip"> 暂无情绪记录 </view>
        </view>
      </view>
    </view>
    <!-- 记录按钮 -->
    <view class="action-button" @click="handleRecordClick">
      <text class="button-text">现在感觉怎么样？记录一下此刻情绪吧！</text>
      <view class="guide-animation">
        <text>👆</text>
      </view>
    </view>
    <!-- 引导弹窗 -->
    <view class="guide-popup" :class="{ 'guide-popup-show': showGuide }">
      <view class="guide-content">
        <text class="guide-title">完善资料</text>
        <text class="guide-desc">请告诉我们一些基本信息，我们将为您提供个性化服务</text>
        <view class="form">
          <view class="form-item">
            <text class="label">昵称</text>
            <input type="text" class="input" v-model="state.nickname" placeholder="请输入昵称"
              placeholder-style="color: #999" confirm-type="done" />
          </view>
          <view class="form-item">
            <text class="label">您目前的状态</text>
            <view class="list">
              <view v-for="(item, index) in statusList" :key="index" :class="[
                'list-item',
                { active: state.selectedStatus === item.value },
              ]" @click="handleSelectStatus(item)">
                <text class="label">
                  {{ item.label }}
                </text>
              </view>
            </view>
          </view>
          <view class="form-item">
            <text class="label">预产期</text>
            <picker mode="date" :value="state.childbirth" :start="formatDate(new Date())" @change="handleDateChange">
              <view class="picker-content">
                <text>{{ state.childbirth || "请选择预产期" }}</text>
                <icon class="iconfont icon-calendar"></icon>
              </view>
            </picker>
          </view>
          <view @click="handleSave" class="save-button">保存</view>
          <view @click="closeGuide" class="guide-button">
            跳过此项，直接开始体验
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useLoginWxapp } from "@/api/login_wxapp";
import { useGetUserMoodHistory } from "@/api/get_user_mood_history";
import { useAppStore } from "@/stores/app";
import { onShow } from "@dcloudio/uni-app";
import { formatDate } from "@/utils/util";
import { useUpdateUserProfile } from "@/api/update_user_profile";
import MoodCard from "@/components/MoodCard/index.vue";

const appStore = useAppStore();

const state = ref({
  nickname: "",
  selectedStatus: "备孕期",
  childbirth: "",
});
const statusList = ref([
  {
    label: "备孕期",
    value: "备孕期",
  },
  {
    label: "孕期",
    value: "孕期",
  },
  {
    label: "产后",
    value: "产后",
  },
]);
const handleSelectStatus = (item: any) => {
  state.value.selectedStatus = item.value;
};
const handleDateChange = (e: any) => {
  state.value.childbirth = e.detail.value;
};
const handleLogin = async () => {
  try {
    const { code } = await uni.login();

    const res = await useLoginWxapp().login_wxapp({
      code,
    });

    if (res?.code === 0) {
      appStore.setCode(code);
      /**
       * 暂时这样存储，保证有数据
       */
      // appStore.setUserId("1");
      appStore.setUserId(res.data.userid);
      uni.showToast({ title: "登录成功" });
    }
  } catch (error) {
    uni.showToast({ title: "登录失败", icon: "none" });
    console.error("登录错误:", error);
  }
};

// const behaviorIcons = ref([]);
// const get_behavior_icons = async () => {
//   const res = await useGetBehaviorIcons().get_behavior_icons({
//     userid: appStore.userid,
//   });
//   if (res?.code === 0) {
//     behaviorIcons.value = res.data.categories.flatMap((item) => item.icons);
//   }
// };
// const getBehavior = (name: string) =>
//   behaviorIcons.value.find((e) => e.name === name)?.icon_url || "";
const records = ref([]);
const get_user_mood_history = async () => {
  const res = await useGetUserMoodHistory().get_user_mood_history({
    userid: appStore.userid,
    start_date: formatDate(new Date(new Date().setDate(new Date().getDate() - 17))),
    end_date: formatDate(new Date())
  });
  if (res?.code === 0) {
    records.value = res.data.records;
  }
};

// 每次进入页面都会触发
onShow(async () => {
  if (!appStore.userid) {
    await handleLogin();
  }
  await get_user_mood_history();
  // await get_behavior_icons();
});

const handleRecordClick = () => {
  uni.navigateTo({
    url: "/pages/manage/index",
  });
};
const showGuide = ref(true);
const closeGuide = () => {
  showGuide.value = false;
};
const handleSave = async () => {
  const pregnancy_weeks = Math.round(
    (new Date(state.value.childbirth).getTime() -
      new Date().getTime()) /
    (1000 * 60 * 60 * 24 * 7)
  );
  const res = await useUpdateUserProfile().update_user_profile({
    userid: appStore.userid,
    nickname: state.value.nickname,
    pregnancy_weeks: pregnancy_weeks,
  })
  if (res?.code === 0) {
    showGuide.value = false;
  }
};
</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";

.form {
  padding: 32rpx;
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);

  .form-item {
    margin-bottom: 32rpx;

    .label {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 16rpx;
      display: block;
      font-weight: 500;
    }

    .input {
      height: 80rpx;
      background: #f8f8f8;
      border-radius: 16rpx;
      padding: 0 24rpx;
      font-size: 28rpx;
      color: #333;

      &:focus {
        border-color: #6aff6a;
        background: #fff;
      }
    }

    .placeholder {
      color: #999;
    }

    .list {
      display: flex;
      flex-wrap: wrap;
      gap: 16rpx;
      margin-top: 16rpx;

      .list-item {
        padding: 16rpx 32rpx;
        background: #f8f8f8;
        border-radius: 999rpx;
        transition: all 0.3s ease;

        &.active {
          background: $primary-blue;

          .label {
            color: #fff;
            font-weight: 500;
          }
        }

        .label {
          font-size: 26rpx;
          color: #666;
          margin: 0;
        }

        &:active {
          opacity: 0.8;
        }
      }
    }
  }

  .picker-content {
    height: 80rpx;
    background: #f8f8f8;
    border-radius: 16rpx;
    padding: 0 24rpx;
    font-size: 28rpx;
    color: #333;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .icon-calendar {
      font-size: 32rpx;
      color: #999;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }

  .save-button {
    height: 80rpx;
    background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
    color: #fff;
    border-radius: 999rpx;
    font-size: 32rpx;
    display: flex;
    justify-content: center;
    align-items: center;

    &:active {
      opacity: 0.8;
    }
  }

  .guide-button {
    margin-top: 40rpx;
    width: 100%;
    height: 80rpx;
    border-radius: 999rpx;
    border: 1px solid #88b2f9;
    color: #fff;
    font-size: 32rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 500;
    color: #88b2f9;

    &:active {
      opacity: 0.9;
    }
  }
}

.home-container {
  position: relative;
  height: 100vh;
  overflow: scroll;
  padding: 32rpx;
  box-sizing: border-box;

  .action-button {
    position: fixed;
    z-index: 999;
    bottom: 80rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    padding: 12rpx 24rpx;
    height: 100rpx;
    border-radius: 999rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
    box-shadow: $box-shadow;

    .button-text {
      color: #fff;
      text-shadow: 0 2rpx 4rpx rgba(#000, 0.1);
    }
  }

  .guide-animation {
    position: absolute;
    top: 60%;
    right: 5%;
    transform: translate(-50%, -50%);
    z-index: 1;

    &::after {
      content: "";
      position: absolute;
      width: 80rpx;
      height: 80rpx;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      animation: static-ripple 1.5s infinite;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    text {
      position: relative;
      z-index: 2;
      display: block;
      animation: bounce 1s infinite;
    }
  }
}

@keyframes static-ripple {
  0% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 1;
  }

  100% {
    transform: translate(-50%, -50%) scale(1.5);
    opacity: 0;
  }
}

@keyframes bounce {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10rpx);
  }
}

.timeline-container {
  background-color: #ffffff;
  transition: all 0.2s ease;
  transform-origin: center;
  border-radius: 32rpx; // 增大圆角
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.12); // 增强阴影
  padding: 40rpx; // 添加内边距
  margin-bottom: 260rpx;

  .header {
    margin-bottom: 32rpx;
    padding-left: 20rpx;

    .title {
      font-size: 40rpx;
      font-weight: 600;
      color: $primary-color;
      line-height: 1.4;
    }
  }

  .scale-list {
    .list-item {
      padding: 24rpx 32rpx; // 增加内边距
      margin: 16rpx 0; // 增加项间距
      border-radius: 16rpx; // 添加圆角
      background-color: #eee;
      transition: all 0.2s ease;
      display: flex;
      justify-content: space-between;
      align-items: center;

      &:active {
        transform: scale(0.98); // 点击缩放效果
      }

      .test-text {
        color: $primary-color;
        background: rgba($primary-color, 0.1);
        border-radius: 32rpx;

        &::after {
          color: darken($primary-color, 10%); // 箭头颜色加深
        }
      }
    }
  }

  .time-line {
    padding-left: 40rpx;
    position: relative;

    &::before {
      content: "";
      position: absolute;
      left: 20rpx;
      top: 20rpx;
      transform: translateX(-50%);
      bottom: 20rpx;
      width: 4rpx;
      background: rgba($primary-color, 0.5);
    }

    .time-line-item {
      position: relative;
      margin-bottom: 40rpx;

      &:last-child {
        margin-bottom: 0;
      }

      .time-node {
        display: flex;
        align-items: center;
        margin-bottom: 20rpx;
        position: relative;

        .date {
          font-size: 32rpx;
          color: $primary-color;
          margin-left: 10rpx;
        }

        .dot {
          width: 20rpx;
          height: 20rpx;
          background: $primary-color;
          border-radius: 50%;
          position: absolute;
          left: -20rpx;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 1;
        }
      }

      .content-card {
        background: rgba(#000, 0.02);
        border-radius: 12rpx;
        padding: 24rpx;

        .mood-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 16rpx;

          .tag {
            background: $primary-pink;
            color: $primary-pink;
            padding: 8rpx 16rpx;
            border-radius: 999rpx;
            font-size: 24rpx;
            display: flex;
            align-items: center;
          }

          .icon {
            width: 60rpx;
            height: 60rpx;
            margin-right: 12rpx;
          }

          .text {
            color: #000;
          }
        }

        .behavior-tags {
          margin-top: 20rpx;
          display: flex;
          flex-wrap: wrap;
          gap: 16rpx;

          .tag {
            background: $primary-yellow;
            color: #000;
            padding: 8rpx 16rpx;
            border-radius: 999rpx;
            font-size: 24rpx;
            display: flex;
            align-items: center;

            .icon {
              margin-right: 12rpx;
              font-size: 28rpx;
              width: 36rpx;
              height: 36rpx;
            }

            image {
              pointer-events: none;
            }
          }
        }

        .notes {
          margin-top: 20rpx;
          color: #000;
          font-size: 26rpx;
          line-height: 1.4;
          background: $primary-yellow;
          padding: 16rpx 16rpx;
          border-radius: 12rpx;
        }
      }
    }

    .empty-tip {
      color: #999;
      text-align: center;
      height: 255rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}

.guide-popup {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  transform: translateY(100%);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  .guide-content {
    background: #fff;
    border-radius: 32rpx 32rpx 0 0;
    padding: 40rpx;
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 -8rpx 24rpx rgba(0, 0, 0, 0.1),
      0 16rpx 48rpx rgba(0, 0, 0, 0.2);

    .guide-title {
      display: block;
      font-size: 36rpx;
      font-weight: bold;
      color: $primary-color;
      margin-bottom: 20rpx;
      text-align: center;
    }

    .guide-desc {
      display: block;
      font-size: 28rpx;
      color: #666;
      margin-bottom: 40rpx;
      text-align: center;
    }
  }
}

.guide-popup-show {
  transform: translateY(0);

  .guide-content {
    transform: translateY(0);
    animation: popup 0.3s ease-out;
  }
}

@keyframes popup {
  0% {
    transform: translateY(100%);
  }

  90% {
    transform: translateY(-5%);
  }

  100% {
    transform: translateY(0);
  }
}
</style>
