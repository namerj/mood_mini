<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">编辑心情</view>
      <view class="mood-groups">
        <view
          v-for="(group, index) in moodGroups"
          :key="index"
          class="mood-item"
        >
          <view class="mood-item-content">
            <view class="image-container" @longpress="handleMood(group)">
              <image :src="group.icon_url"></image>
            </view>
            <view class="mood-item-label">
              <text>
                {{ group.name }}
              </text>
            </view>
          </view>
        </view>
        <!-- 新增按钮 -->
        <view class="mood-item add-item" @click="handleAddMood">
          <view class="mood-item-content">
            <view class="image-container">
              <icon class="iconfont icon-plus"></icon>
            </view>
          </view>
        </view>
      </view>

      <view class="button-group">
        <view @click="handleCancel" class="button">取消</view>
        <!-- <view @click="handleSave" class="button">保存</view> -->
      </view>
      <view class="tips">
        <text>
          误删了初始心情？<text @click="handleResetMood" class="link">
            点击这里恢复
          </text>
        </text>
      </view>
    </MoodCard>
    <uni-popup ref="actionSheet" type="bottom">
      <view class="popup-content">
        <view class="popup-item" @click="handleEditMood">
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
import { ref, onMounted, nextTick } from "vue";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useInitMoodCategories } from "@/api/init_mood_categories";
import uniPopup from "@dcloudio/uni-ui/lib/uni-popup/uni-popup.vue";
import { useManageMoodCategory } from "@/api/manage_mood_category";
const appStore = useAppStore();
const moodGroups = ref<Array<any>>([]);
const actionSheet = ref<InstanceType<typeof uniPopup> | null>(null);
const currentMood = ref({});

const init_mood_categories = async () => {
  const res = await useInitMoodCategories().init_mood_categories({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    moodGroups.value = res.data.categories;
  }
};
const handleMood = async (mood: any) => {
  console.log(mood, "mood");
  
  currentMood.value = mood;
  actionSheet.value?.open();
};
const handleAddMood = async () => {
  uni.navigateTo({
    url: "/pages/manage/manageMoodEdit?type=add",
  });
};
const handleResetMood = async () => {};
const handleEditMood = () => {
  uni.navigateTo({
    url: `/pages/manage/manageMoodEdit?type=edit&mood_id=${currentMood.value?.mood_id}&name=${currentMood.value?.name}&score=${currentMood.value?.score}&icon_url=${currentMood.value?.icon_url}`,
  });
};
const showDeleteConfirm = async () => {
  uni.showModal({
    title: "确认删除",
    content: "删除后记录心情时将不再显示该心情，但历史已记录内容不变",
    success: async (sys) => {
      if (sys.confirm) {
        // 执行删除操作
        const res = await useManageMoodCategory().manage_mood_category({
          userid: appStore.userid,
          name: currentMood.value?.name,
          mood_id: currentMood.value?.mood_id,
          action: "delete",
        });
        if (res?.code === 0) {
          uni.showToast({
            title: "删除成功",
            icon: "success",
            duration: 2000,
          });
          await init_mood_categories();
          actionSheet.value?.close();
        }
      }
    },
  });
};

const handleCancel = () => {
  uni.navigateTo({
    url: "/pages/manage/index",
  });
};
onMounted(async () => {
  actionSheet.value?.close();
  await init_mood_categories();
});
</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";
.mood-groups {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20rpx;
  margin-top: 30rpx;

  .mood-item {
    .mood-item-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      .image-container {
        width: 80rpx;
        height: 80rpx;
        display: flex;
        justify-content: center;
        align-items: center;
        align-items: center;
        border-radius: 50%;
        &.selected {
          background-color: $primary-color;
        }
        .iconfont {
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
      image {
        width: 100%;
        height: 100%;
        pointer-events: none;
        user-select: none;
      }

      .mood-item-label {
        font-size: 24rpx;
        color: #000;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .mood-item-count {
        color: $primary-color;
        font-size: 28rpx;
        font-weight: 700;
        margin-left: 8rpx;
      }
    }
  }
  .add-item {
    .mood-item-content {
      .image-container {
        width: 70rpx;
        height: 70rpx;
        border: 2px solid $primary-color;
        background-color: $primary-color;
        .iconfont {
          color: white;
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
.tips {
  margin: 40rpx 30rpx 0;
  padding: 20rpx;
  border-radius: 12rpx;
  text-align: center;
  font-size: 28rpx;
  color: #666;

  .link {
    color: #00c853;
    padding: 0 10rpx;
    position: relative;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4rpx;
      height: 2rpx;
      background: currentColor;
      opacity: 0.3;
      transition: opacity 0.3s;
    }

    &:active {
      color: #009624;
      &::after {
        opacity: 0.8;
      }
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
