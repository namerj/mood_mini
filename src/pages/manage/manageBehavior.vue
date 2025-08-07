<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">编辑行为</view>
      <view class="behavior-groups">
        <view v-for="(group, index) in behaviorGroups" :key="index">
          <view class="behavior-group">
            <view class="behavior-group-title">
              <text>{{ group.name }}</text>
              <view class="button-group">
                <icon @click="handleEditGroup(group)" class="iconfont icon-edit"></icon>
                <icon @click="handleDeleteGroup(group)" class="iconfont icon-delete"></icon>
              </view>
            </view>
            <view class="behavior-group-list">
              <view
                v-for="(behavior, index) in group.behaviors"
                :key="index"
                class="behavior-item"
              >
                <view class="behavior-item-content">
                  <view
                    class="image-container"
                    @longpress="handleBehavior(behavior)"
                  >
                    <image :src="behavior.icon_url"></image>
                  </view>
                  <view class="behavior-item-label">{{ behavior.name }}</view>
                </view>
              </view>
              <!-- 新增按钮 -->
              <view class="behavior-item add-item" @click="handleAddBehavior(group)">
                <view class="behavior-item-content">
                  <view class="image-container">
                    <icon class="iconfont icon-plus"></icon>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="button-group">
        <view class="button">取消</view>
        <view class="button">保存</view>
      </view>
    </MoodCard>
    <uni-popup ref="actionSheet" type="bottom">
      <view class="popup-content">
        <view class="popup-item" @click="handleEditBehavior">
          <text>编辑</text>
        </view>
        <view class="popup-item" @click="showDeleteConfirm">
          <text>删除</text>
        </view>
        <view class="popup-item cancel" @click="actionSheet?.close()">
          <text>取消</text>
        </view>
      </view>
    </uni-popup>
  </view>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useInitBehaviorGroups } from "@/api/init_behavior_groups";
import { useManageBehavior } from "@/api/manage_behavior";
import uniPopup from "@dcloudio/uni-ui/lib/uni-popup/uni-popup.vue";

const appStore = useAppStore();
const actionSheet = ref<InstanceType<typeof uniPopup>>();
const currentBehavior = ref<any>(null);
const behaviorGroups = ref<Array<any>>([]);
const init_behavior_groups = async () => {
  const res = await useInitBehaviorGroups().init_behavior_groups({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    behaviorGroups.value = res.data.groups;
  }
};
const handleEditGroup = async (group: any) => {
  uni.navigateTo({
    url: `/pages/manage/manageBehaviorGroupEdit?type=edit&group_id=${group.group_id}&name=${group.name}`,
  })
};
const handleAddGroup = async () => {
  uni.navigateTo({
    url: `/pages/manage/manageBehaviorGroupEdit?type=add`,
  })
};
const handleDeleteGroup = async (group: any) => {
  uni.showModal({
    title: "确认删除",
    content: "删除后无法恢复，请谨慎操作",
    success: async (sys) => {
      if (sys.confirm) {
        
      }
    }
  })
};
const handleBehavior = async (behavior: any) => {
  currentBehavior.value = behavior;
  actionSheet.value?.open();
};
const handleAddBehavior = async (group: any) => {
  uni.navigateTo({
    url: `/pages/manage/manageBehaviorEdit?type=add&group_id=${group.group_id}&group_name=${group.name}`,
  })
};
const handleEditBehavior = async () => {
  const group_name = behaviorGroups.value.find((group) => group.group_id === currentBehavior.value?.group_id)?.name;
  uni.navigateTo({
    url: `/pages/manage/manageBehaviorEdit?type=edit&behavior_id=${currentBehavior.value?.behavior_id}&name=${currentBehavior.value?.name}&group_id=${currentBehavior.value?.group_id}&group_name=${group_name}`,
  })
};
const showDeleteConfirm = async () => {
  uni.showModal({
    title: "确认删除",
    content: "删除后无法恢复，请谨慎操作",
    success: async (sys) => {
      if (sys.confirm) {
        const res = await useManageBehavior().manage_behavior({
          userid: appStore.userid,
          action: "delete",
          behavior_id: currentBehavior.value?.behavior_id,
        })
        if (res?.code === 0) {
          uni.showToast({
            title: "删除成功",
            duration: 2000
          });
          await init_behavior_groups();
          actionSheet.value?.close();
        }
      }
    }
  })
};
onMounted(async () => {
  actionSheet.value?.close();
  await init_behavior_groups();
});

</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";

.behavior-groups {
  .behavior-group {
    margin-bottom: 40rpx;

    .behavior-group-title {
      font-size: 28rpx;
      color: #000;
      margin-bottom: 20rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .button-group {
        vertical-align: baseline;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10rpx;

        .iconfont {
          font-size: 20px;
          line-height: inherit;
          vertical-align: text-top;
          display: inline-flex;
          align-items: center;
        }
      }
    }

    &-list {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20rpx;
    }
  }

  .behavior-item {
    .behavior-item-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      .image-container {
        width: 60rpx;
        height: 60rpx;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 2px solid #000;
        border-radius: 50%;
        &.selected {
          background-color: $primary-color;
        }
      }
      image {
        width: 100%;
        height: 100%;
        user-select: none;
        pointer-events: none;
      }

      .behavior-item-label {
        font-size: 24rpx;
        color: #000;
        text-align: center;
        line-height: 1.4;
      }
    }
  }
  .add-item {
    .behavior-item-content {
      .image-container {
        width: 60rpx;
        height: 60rpx;
        border: 2px solid $primary-color;
        background-color: $primary-color;
        .iconfont {
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
    }
  }
}
.button-group {
  display: flex;
  gap: 20rpx;
  padding: 20rpx;
  margin-top: 30rpx;

  .button {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 60rpx;
    border-radius: 999px;
    font-size: 32rpx;
    transition: all 0.3s;

    &:first-child {
      background: #f5f5f5;
      color: #666;
    }

    &:last-child {
      background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
      color: white;
    }
  }
}
.popup-content {
  background-color: #fff;
  border-radius: 24rpx 24rpx 0 0;
  padding: 32rpx;
}

.popup-item {
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #333;
  position: relative;

  &:not(:last-child)::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background-color: #eee;
    transform: scaleY(0.5);
  }

  &.cancel {
    margin-top: 16rpx;
    color: #666;
  }

  &:active {
    background-color: #f5f5f5;
  }
}
</style>
