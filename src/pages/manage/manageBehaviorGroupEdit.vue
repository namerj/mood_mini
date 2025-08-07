<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">
        {{ header.title }}
      </view>
      <view class="form">
        <view class="form-item">
          <view class="form-item-label">行为分组</view>
          <view class="form-item-content">
            <input
              v-model="behaviorGroup.name"
              class="form-item-input"
              type="text"
              placeholder="请输入行为分组名称"
            />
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
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useManageBehaviorGroup } from "@/api/manage_behavior_group";

const appStore = useAppStore();
const header = ref({
  title: "",
  type: "",
});
const behaviorGroup = ref({
  name: "",
  group_id: 0,
});
onLoad((options) => {
  if (options?.type === "add") {
    header.value.title = "新增行为分组";
    header.value.type = "add";
  }
  if (options?.type === "edit") {
    header.value.title = "编辑行为分组";
    header.value.type = "edit";
    behaviorGroup.value.name = options?.name;
    behaviorGroup.value.group_id = options?.group_id;
  }
});
const handleCancel = () => {
  uni.navigateTo({
    url: "/pages/manage/manageBehavior",
  });
};
const handleSave = async () => {
  if (header.value.type === "add") {
    const res = await useManageBehaviorGroup().manage_behavior_group({
      userid: appStore.userid,
      action: "add",
      group_name: behaviorGroup.value.name,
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
    const res = await useManageBehaviorGroup().manage_behavior_group({
      userid: appStore.userid,
      action: "update",
      group_id: Number(behaviorGroup.value.group_id),
      name: behaviorGroup.value.name,
    });
    if (res?.code === 0) {
      uni.showToast({
        title: "修改成功",
        duration: 2000,
      })
      uni.navigateTo({
        url: "/pages/manage/manageBehavior",
      })
    }
  }
};
</script>
<style lang="scss" scoped>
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
