<template>
  <view class="page-container">
    <MoodCard>
      <!-- 个人信息区域 -->
      <view class="user-info">
        <view class="avatar-container">
          <image class="avatar" :src="profile.avatar" mode="aspectFill" />
        </view>
        <view class="info">
          <view @click="handleEditProfile" class="name">
            <text>{{ profile.nickname }}</text>
            <icon class="iconfont icon-edit"></icon>
          </view>
          <view class="status">孕期 {{ profile.pregnancy_weeks }} 周</view>
        </view>
      </view>
    </MoodCard>
    <MoodCard>
      <!-- 数据统计区域 -->
      <view class="statistics">
        <view class="stat-item">
          <text class="number">{{ profile.stats.recorded_days_count }}</text>
          <text class="label">已记录天数</text>
        </view>
        <view class="stat-item">
          <text class="number">{{ profile.stats.mood_count }}</text>
          <text class="label">情绪打卡</text>
        </view>
        <view class="stat-item">
          <text class="number">{{ profile.stats.behavior_count }}</text>
          <text class="label">行为记录</text>
        </view>
      </view>
    </MoodCard>
    <MoodCard>
      <!-- 功能菜单列表 -->
      <view class="menu-list">
        <view
          class="menu-item"
          v-for="(item, index) in menuItems"
          :key="index"
          @tap="handleMenuClick(item)"
        >
          <image class="menu-icon" :src="item.icon" mode="aspectFill" />
          <text class="menu-text">{{ item.title }}</text>
          <icon class="iconfont icon-right"></icon>
        </view>
      </view>
    </MoodCard>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { onShow } from "@dcloudio/uni-app";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useGetUserProfile } from "@/api/get_user_profile";

const appStore = useAppStore();

const profile = ref({
  avatar: "/static/image/avatar/avatar_girl.png",
  userid: "",
  nickname: "",
  gender: null,
  age: 0,
  pregnancy_weeks: 0,
  interests: [],
  last_updated: "",
  stats: {
    recorded_days_count: 0,
    mood_count: 0,
    behavior_count: 0,
  },
});

// 菜单项
const menuItems = ref([
  {
    title: "心理测评",
    icon: "/static/image/icons/心理测评.svg",
    path: "/pages/scale/index",
  },
  {
    title: "编辑心情",
    icon: "/static/image/icons/编辑心情.svg",
    path: "/pages/manage/manageMood",
  },
  {
    title: "编辑活动",
    icon: "/static/image/icons/编辑活动.svg",
    path: "/pages/manage/manageBehavior",
  },
]);

// 菜单点击处理
const handleMenuClick = (item: any) => {
  uni.navigateTo({
    url: item.path,
  });
};

const get_user_profile = async () => {
  const res = await useGetUserProfile().get_user_profile({
    userid: appStore.userid,
  });
  if (res?.code == 0) {
    appStore.setNickName(res.data.profile.nickname);
    appStore.setGender(res.data.profile.gender);
    profile.value.nickname = res.data.profile.nickname;
    profile.value.pregnancy_weeks = res.data.profile.pregnancy_weeks;
    profile.value.stats = res.data.profile.stats;
  }
};

const handleEditProfile = () => {
  uni.navigateTo({
    url: "/pages/my/updateProfile",
  });
};
onShow(async () => {
  await get_user_profile();
});
</script>

<style lang="scss">
@import "@/styles/common.scss";

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 20rpx;

  .avatar-container {
    margin-bottom: 24rpx;
  }

  .avatar {
    width: 140rpx;
    height: 140rpx;
    border-radius: 50%;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  }

  .info {
    .name {
      font-size: 36rpx;
      font-weight: 600;
      color: #333;
      .iconfont {
        font-size: 36rpx;
        color: #999;
        margin-left: 10rpx;
      }
    }

    .status {
      font-size: 28rpx;
      color: #666;
      background: #f5f5f5;
      padding: 6rpx 16rpx;
      margin-top: 12rpx;
      border-radius: 20rpx;
    }
  }
}

.statistics {
  display: flex;
  justify-content: space-around;
  padding: 30rpx 20rpx;

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12rpx;

    .number {
      font-size: 40rpx;
      font-weight: 600;
      color: $primary-color;
    }

    .label {
      font-size: 26rpx;
      color: #666;
    }
  }
}

.menu-list {
  padding: 10rpx 0;

  .menu-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }

    .menu-icon {
      width: 44rpx;
      height: 44rpx;
      margin-right: 20rpx;
    }

    .menu-text {
      flex: 1;
      font-size: 30rpx;
      color: #333;
    }

    .iconfont {
      font-size: 28rpx;
      color: #999;
      display: flex;
      align-items: center;
    }
  }
}
</style>
