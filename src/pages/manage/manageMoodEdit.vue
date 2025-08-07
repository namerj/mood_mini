<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">{{ header.title }}</view>
      <view class="form">
        <view class="form-item">
          <view class="image-container">
            <image
              v-if="header.type === 'add'"
              :src="mood.icon_url"
              class="image"
            ></image>
            <image
              v-if="header.type === 'edit'"
              :src="mood.icon_url"
              class="image"
            ></image>
          </view>
        </view>
        <view class="form-item">
          <view class="form-item-label">心情名称</view>
          <view class="form-item-content">
            <input
              v-model="mood.name"
              type="text"
              placeholder="请输入心情名称"
              class="form-item-input"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="form-item-label">心情指数</view>
          <view class="form-item-content">
            <slider
              :value="mood.score"
              @change="handleSliderChange"
              min="0"
              max="10"
              step="1"
              block-size="20"
              show-value
              active-color="#f5bfc6"
              class="slider"
            ></slider>
          </view>
        </view>
        <view class="form-item">
          <view class="form-item-label">心情图标</view>
          <view class="form-item-content">
            <view class="icon-list">
              <view
                class="list-item"
                v-for="(item, index) in icons"
                :key="index"
                :class="{ selected: isSelected(item) }"
                @click="handleSelectIcon(item)"
              >
                <image :src="item.icon_url" class="image"></image>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="button-group">
        <view @click="handleCancel" class="button cancel">取消</view>
        <view @click="handleSave" class="button submit">保存</view>
      </view>
    </MoodCard>
  </view>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { onLoad, onShow } from "@dcloudio/uni-app";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useManageMoodCategory } from "@/api/manage_mood_category";
import { useGetConfig } from "@/api/get_config";
const header = ref({
  title: "",
  type: "",
});
const mood = ref({
  mood_id: 0,
  name: "",
  score: 0,
  icon_url: "",
});
const icons = ref([]);
const appStore = useAppStore();
onLoad((options) => {
  console.log(options, "options");

  if (options?.type === "add") {
    header.value = {
      title: "添加心情",
      type: "add",
    };
  }
  if (options?.type === "edit") {
    header.value = {
      title: "编辑心情",
      type: "edit",
    };
    mood.value.mood_id = options?.mood_id;
    mood.value.name = options?.name;
    mood.value.score = Number(options?.score);
    mood.value.icon_url = options?.icon_url;
  }
});
const handleCancel = () => {
  uni.navigateTo({
    url: "/pages/manage/manageMood",
  });
};
const handleSave = async () => {
  const res = await useManageMoodCategory().manage_mood_category({
    userid: appStore.userid,
    name: mood.value.name,
    score: mood.value.score,
    icon_url: mood.value.icon_url,
    mood_id: mood.value.mood_id,
    action: header.value.type === "add" ? "add" : "update",
  });
  if (res?.code === 0) {
    uni.showToast({
      title: "保存成功",
      icon: "success",
      duration: 2000,
    });
    uni.navigateTo({
      url: "/pages/manage/manageMood",
    });
  }
};
// 获取心情图标
const get_config = async () => {
  const res = await useGetConfig().get_config({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    icons.value = res?.data;
  }
};
const handleSliderChange = (event: any) => {
  mood.value.score = event.detail.value;
};
const selectedIcon = ref<any>([]);
const handleSelectIcon = (item: any) => {
  selectedIcon.value.splice(0, 1, item);
  mood.value.icon_url = item.icon_url;
};
const isSelected = computed(() => {
  return (item: any) => {
    return selectedIcon.value.some((icon: any) => icon.name === item.name);
  };
});

onShow(async () => {
  await get_config();
});
</script>
<style scoped lang="scss">
@import "@/styles/common.scss";
.header {
  font-size: 36rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40rpx;
}

.form {
  padding: 0 30rpx;

  .form-item {
    margin-bottom: 30rpx;
    .image-container {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 120rpx;
      height: 120rpx;
      background: #f8f8f8;
      border-radius: 999rpx;
      margin: auto;
    }

    .form-item-label {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 16rpx;
    }

    .form-item-content {
      .form-item-input {
        height: 80rpx;
        background: #f8f8f8;
        border-radius: 12rpx;
        padding: 0 24rpx;
        font-size: 28rpx;
      }

      .slider {
        margin: 15rpx 0;
        padding-left: 24rpx;
      }
    }
  }
}

.icon-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
  .list-item {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100rpx;
    height: 100rpx;
    border-radius: 999rpx;
    box-sizing: border-box;
    image {
      width: 110rpx;
      height: 110rpx;
      border-radius: 999rpx;
      pointer-events: none;
      user-select: none; // 禁止用户选择图片，防止图片被选中时出现蓝色框框等效果，影响用户体验;
    }
    &.selected {
      background-color: $primary-color;
    }
  }
}

.button-group {
  display: flex;
  gap: 20rpx;
  padding: 20rpx 30rpx;
  margin-top: 40rpx;

  .button {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 80rpx;
    border-radius: 999px;
    font-size: 32rpx;
    transition: all 0.3s;

    &.cancel {
      background: #f5f5f5;
      color: #666;

      &:active {
        background: #e9e9e9;
      }
    }

    &.submit {
      background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
      color: white;

      &:active {
        opacity: 0.9;
      }
    }
  }
}
</style>
