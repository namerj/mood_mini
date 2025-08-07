<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">{{ header.title }}</view>
      <view class="form">
        <view class="form-item">
          <view class="form-item-label">行为分组</view>
          <view class="form-item-content">
            <input
              v-model="behavior.group_name"
              class="form-item-input"
              type="text"
              placeholder="请输入行为分组"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="form-item-label">行为名称</view>
          <view class="form-item-content">
            <input
              v-model="behavior.name"
              class="form-item-input"
              type="text"
              placeholder="请输入行为名称"
            />
          </view>
        </view>
        <view class="form-item">
          <view class="form-item-label">行为图标</view>
          <view class="form-item-content">
            <view class="categories-list">
              <view
                class="list-item"
                v-for="(category, index) in categories"
                :key="index"
              >
                <view class="category-title">{{ category.category }}</view>
                <view class="icon-list">
                  <view
                    class="list-item"
                    v-for="(icon, index) in category.icons"
                    :key="index"
                    :class="{ selected: isSelected(icon) }"
                    @click="handleSelectIcon(icon)"
                  >
                    <image :src="icon.icon_url" />
                  </view>
                </view>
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
import { ref, computed } from "vue";
import { onLoad, onShow } from "@dcloudio/uni-app";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useManageBehavior } from "@/api/manage_behavior";
import { useGetBehaviorIcons } from "@/api/get_behavior_icons";

const appStore = useAppStore();
const header = ref({
  title: "",
  type: "",
});
const behavior = ref({
  behavior_id: 0,
  name: "",
  group_id: 0,
  group_name: "",
  icon_url: "",
  icon_id: 0,
});
const categories = ref([]);
const handleCancel = () => {
  uni.navigateTo({
    url: "/pages/manage/manageBehavior",
  });
};
const handleSave = async () => {
  if (header.value.type === "add") {
    const res = await useManageBehavior().manage_behavior({
      userid: appStore.userid,
      action: "add",
      behavior_name: behavior.value.name,
      group_id: behavior.value.group_id,
      icon_id: behavior.value.icon_id,
      icon_url: behavior.value.icon_url,
    });
    if (res?.code === 0) {
      uni.showToast({
        title: "添加成功",
        duration: 2000,
      });
      uni.navigateTo({
        url: "/pages/manage/manageBehavior",
      });
    }
  }
  if (header.value.type === "edit") {
    const res = await useManageBehavior().manage_behavior({
      userid: appStore.userid,
      action: "update",
      behavior_id: behavior.value.behavior_id,
      behavior_name: behavior.value.name,
      group_id: behavior.value.group_id,
      icon_id: behavior.value.icon_id,
      icon_url: behavior.value.icon_url,
    });
    if (res?.code === 0) {
      uni.showToast({
        title: "修改成功",
        duration: 2000,
      });
      uni.navigateTo({
        url: "/pages/manage/manageBehavior",
      });
    }
  }
};

const get_behavior_icons = async () => {
  const res = await useGetBehaviorIcons().get_behavior_icons({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    categories.value = res.data.categories;
  }
};

const selectedIcon = ref<any>([]);
const handleSelectIcon = (item: any) => {
  selectedIcon.value.splice(0, 1, item);
  behavior.value.icon_id = item.icon_id;
  behavior.value.icon_url = item.icon_url;
};
const isSelected = computed(() => {
  return (item: any) => {
    return selectedIcon.value.some((icon: any) => icon.name === item.name);
  };
});

onShow(async () => {
  await get_behavior_icons();
});
onLoad((options) => {
  if (options?.type === "add") {
    header.value.title = "新增行为";
    header.value.type = "add";
    behavior.value.group_id = Number(options?.group_id);
    behavior.value.group_name = options?.group_name;
  }
  if (options?.type === "edit") {
    header.value.title = "编辑行为";
    header.value.type = "edit";
    behavior.value.behavior_id = Number(options?.behavior_id);
    behavior.value.name = options?.name;
    behavior.value.group_id = Number(options?.group_id);
    behavior.value.group_name = options?.group_name;
  }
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

    .form-item-label {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 16rpx;
    }

    .form-item-content {
      .form-item-input {
        width: 100%;
        height: 80rpx;
        background: #f8f8f8;
        border-radius: 12rpx;
        padding: 0 24rpx;
        font-size: 28rpx;
      }

      .slider {
        margin: 15rpx 0;
        padding: 0 24rpx;
      }
    }
  }
}

.categories-list {
  .category-title {
    font-size: 28rpx;
    color: #333;
    margin: 16rpx 0;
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
    width: 80rpx;
    height: 80rpx;
    border: 2px solid #000;
    border-radius: 999rpx;
    box-sizing: border-box;
    image {
      width: 80rpx;
      height: 80rpx;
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
