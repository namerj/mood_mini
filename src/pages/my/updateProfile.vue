<template>
  <view class="page-container">
    <view class="wrap">
      <!-- 头像上传 -->
      <!-- <view class="avatar-section" @click="handleUploadAvatar">
        <view class="avatar-container">
          <image
            v-if="profile.avatar"
            :src="profile.avatar"
            class="avatar"
            mode="aspectFill"
          />
          <view v-else class="camera-icon">
            <icon class="iconfont icon-camera"></icon>
          </view>
        </view>
        <text class="upload-text">点击更换头像</text>
      </view> -->
      <!-- 基本信息 -->
      <view class="form">
        <view class="form-item">
          <view class="label">
            <text>昵称</text>
          </view>
          <view class="content">
            <input
              type="text"
              placeholder="请输入"
              v-model="profile.nickname"
              class="input-class"
              placeholder-class="placeholder"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="label">
            <text>性别</text>
          </view>
          <view class="content">
            <MoodPicker
              mode="selector"
              :range="genderOptions"
              :value="genderOptions[genderIndex]"
              @change="onGenderChange"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="label">
            <text>生日</text>
          </view>
          <view class="content">
            <MoodPicker
              mode="date"
              :value="profile.birthday"
              @change="onBirthdayChange"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="label">
            <text>状态</text>
          </view>
          <view class="content">
            <MoodPicker
              mode="selector"
              :range="statusOptions"
              :value="statusOptions[statusIndex]"
              @change="onStatusChange"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="label">
            <text>预产期</text>
          </view>
          <view class="content">
            <MoodPicker
              mode="date"
              :value="profile.childbirth"
              @change="onChildbirthChange"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="label">
            <text>手机号</text>
          </view>
          <view class="content">
            <input type="text" placeholder="请输入" v-model="profile.phone" />
          </view>
        </view>
      </view>

      <view class="save-btn" @click="handleSave">
        <text class="save-text">保存</text>
      </view>
      <view class="logout-btn" @click="handleLogout">
        <text class="logout-text">退出登录</text>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import MoodPicker from "@/components/MoodPicker/index.vue";
import { useAppStore } from "@/stores/app";
import { useUpdateUserProfile } from "@/api/update_user_profile";
import { onShow } from "@dcloudio/uni-app";

const appStore = useAppStore();
const profile = ref({
  avatar: "",
  nickname: "",
  gender: "",
  birthday: "",
  age: 0, // 年龄
  status: "",
  childbirth: "",
  pregnancy_weeks: 0,
  phone: "",
});
const genderOptions = ["男", "女"];
const genderIndex = ref(1);
const statusOptions = ["备孕", "孕期", "产后"];
const statusIndex = ref(0);
const childbirth = ref("");

const handleUploadAvatar = async () => {};
const onGenderChange = (value: any) => {
  genderIndex.value = value;
  profile.value.gender = genderOptions[genderIndex.value];
};
const onBirthdayChange = (value: any) => {
  profile.value.birthday = value;
  const birthday = new Date(profile.value.birthday);
  const now = new Date();
  const age = now.getFullYear() - birthday.getFullYear();
  profile.value.age = age;
};
const onStatusChange = (value: any) => {
  statusIndex.value = value;
};
const onChildbirthChange = (value: any) => {
  profile.value.childbirth = value;
};

const handleSave = async () => {
  const pregnancy_weeks = Math.round(
    (new Date(profile.value.childbirth).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24 * 7)
  );
  const res = await useUpdateUserProfile().update_user_profile({
    userid: appStore.userid,
    nickname: profile.value.nickname,
    gender: profile.value.gender,
    age: profile.value.age,
    pregnancy_weeks: pregnancy_weeks,
  });
  if (res?.code === 0) {
    uni.showToast({
      title: "保存成功",
      icon: "success",
      duration: 2000,
    });
    uni.navigateBack({
      delta: 1,
    });
  }
};
const handleLogout = () => {};
onShow(async () => {
  profile.value.nickname = appStore.nickname;
  profile.value.gender = appStore.gender;
});
</script>
<style scoped lang="scss">
@import "@/styles/common.scss";

.wrap {
  padding: 0 40rpx;
}
.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20rpx 0;
  margin-bottom: 30rpx;
  .upload-text {
    font-size: 24rpx;
    color: #666;
    margin-top: 16rpx;
  }
}

.avatar-container {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  overflow: hidden;
  background: #f5f5f5;
  display: flex;
  justify-content: center;
  align-items: center;
  .avatar {
    width: 100%;
    height: 100%;
  }

  .camera-icon {
    background: #f8f8f8;
    backdrop-filter: blur(10px);
    width: 100%;
    height: 100%;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    .icon-camera {
      color: #333;
      font-size: 48rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}

.form {
  .form-item {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;

    .label {
      width: 120rpx; // 固定label宽度
      font-size: 28rpx;
      color: #333;
    }

    .content {
      flex: 1;
    }
  }
}

.save-btn,
.logout-btn {
  margin-top: 60rpx;
  height: 80rpx;
  border-radius: 999rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}
.save-btn {
  background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
  color: #fff;
  font-size: 32rpx;
  font-weight: 500;
}
.logout-btn {
  margin-top: 40rpx;
  width: 100%;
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
</style>
