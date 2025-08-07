<template>
  <view class="page-container">
    <MoodCard v-if="appStore.showGuideRecord">
      <view class="guide-container">
        <view class="header">操作指南(实验功能)</view>
        <view class="content">
          <view class="list">
            <view class="list-item">
              <icon class="iconfont icon-check"></icon>
              <text>点击图标选择心情</text>
            </view>
            <view class="list-item">
              <icon class="iconfont icon-check"></icon>
              <text>点击图标选择行为</text>
            </view>
            <view class="list-item">
              <icon class="iconfont icon-check"></icon>
              <text>填写备注文字</text>
            </view>
            <view class="list-item">
              <icon class="iconfont icon-check"></icon>
              <text>点击保存记录</text>
            </view>
          </view>
          <view @click="handleGet" class="get-btn">已了解</view>
        </view>
      </view>
    </MoodCard>
    <MoodCard>
      <view class="header">
        <text>今天感觉如何?</text>
        <icon @click="navigateToManageMood" class="iconfont icon-edit"></icon>
      </view>
      <view class="mood-groups">
        <view
          v-for="(group, index) in moodGroups"
          :key="index"
          class="mood-item"
        >
          <view class="mood-item-content">
            <view
              class="image-container"
              @click="toggleMoodSelection(group.mood_id)"
              :class="{ selected: isMoodSelected(group.mood_id) }"
            >
              <image :src="group.icon_url"></image>
            </view>
            <view class="mood-item-label">
              <text>
                {{ group.name }}
              </text>
              <text
                class="mood-item-count"
                v-if="moodCountMap.get(group.mood_id)"
              >
                x{{ moodCountMap.get(group.mood_id) || "" }}
              </text>
            </view>
          </view>
        </view>
      </view>
      <view class="button-container" @click="clearMoodList">
        <view class="clear-btn">清空情绪</view>
      </view>
    </MoodCard>
    <MoodCard>
      <view class="header">
        <text>今天做了什么?</text>
        <icon
          @click="navigateToManageBehavior"
          class="iconfont icon-edit"
        ></icon>
      </view>
      <view class="behavior-groups">
        <view v-for="(group, index) in behaviorGroups" :key="index">
          <view class="behavior-group">
            <view class="behavior-group-title">
              <text>{{ group.name }}</text>
              <view class="button-group">
                <icon
                  @click="navigateToManageBehavior"
                  class="iconfont icon-plus"
                ></icon>
                <icon @click="handleCollapse" class="iconfont icon-down"></icon>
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
                    @click="toggleBehaviorSelection(behavior.behavior_id)"
                    :class="{
                      selected: isBehaviorSelected(behavior.behavior_id),
                    }"
                  >
                    <image :src="behavior.icon_url"></image>
                  </view>
                  <view class="behavior-item-label">{{ behavior.name }}</view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </MoodCard>
    <MoodCard>
      <view class="header">备注</view>
      <view class="notes-container">
        <textarea
          placeholder="请输入备注"
          v-model="notes"
          maxlength="200"
          rows="4"
          class="notes-input"
        ></textarea>
        <view class="word-count">{{ wordCount }}/200</view>
      </view>
    </MoodCard>
    <view class="button-container" @click="handleSave">
      <view class="save-button">保存记录</view>
    </view>
  </view>
</template>
<script setup lang="ts">
import { ref, onMounted, computed, type Ref, watchEffect } from "vue";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useGetConfig } from "@/api/get_config";
import { useGetBehaviorIcons } from "@/api/get_behavior_icons";
import { useInitMoodCategories } from "@/api/init_mood_categories";
import { useInitBehaviorGroups } from "@/api/init_behavior_groups";
import { useSaveMood } from "@/api/save_mood";

const appStore = useAppStore();
const moodList = ref([]);
const behaviorList = ref([]);
const moodGroups = ref<Array<any>>([]);
const behaviorGroups = ref<Array<any>>([]);
const notes = ref("");
const wordCount = computed(() => notes.value.length);

const selectedMoods = ref<Array<{ mood_id: number; count: number }>>([]);
const selectedBehaviors = ref<Array<{ behavior_id: number }>>([]);

const handleGet = () => {
  appStore.showGuideRecord = false;
};
const selectedMoodIds = computed(
  () => new Set(selectedMoods.value.map((mood) => mood.mood_id))
);
const isMoodSelected = computed(() => (id: number) => {
  return selectedMoodIds.value.has(id);
});
const moodCountMap = computed(() => {
  return new Map(selectedMoods.value.map((mood) => [mood.mood_id, mood.count]));
});
const selectedBehaviorIds = computed(
  () => new Set(selectedBehaviors.value.map((behavior) => behavior.behavior_id))
);
const isBehaviorSelected = computed(() => (id: number) => {
  return selectedBehaviorIds.value.has(id);
});

// 获取心情图标
const get_config = async () => {
  const res = await useGetConfig().get_config({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    moodList.value = res.data;
  }
};
// 获取行为图标
const get_behavior_icons = async () => {
  const res = await useGetBehaviorIcons().get_behavior_icons({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    behaviorList.value = res.data.categories.flatMap((c) => c.icons);
  }
};

const getImageUrl = computed(() => {
  return (array: Array<any>, name: string) => {
    return array.find((item) => item.name === name)?.icon_url;
  };
});

const init_mood_categories = async () => {
  const res = await useInitMoodCategories().init_mood_categories({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    moodGroups.value = res.data.categories;
  }
};
const init_behavior_groups = async () => {
  const res = await useInitBehaviorGroups().init_behavior_groups({
    userid: appStore.userid,
  });
  if (res?.code === 0) {
    behaviorGroups.value = res.data.groups;
  }
};

const clearMoodList = () => {
  selectedMoods.value = [];
};
const toggleMoodSelection = (moodId: number) => {
  const index = selectedMoods.value.findIndex(
    (item) => item.mood_id === moodId
  );
  if (index > -1) {
    selectedMoods.value[index].count++;
  } else {
    selectedMoods.value.push({ mood_id: moodId, count: 1 });
  }
};
const toggleBehaviorSelection = (behaviorId: number) => {
  const index = selectedBehaviors.value.findIndex(
    (item) => item.behavior_id === behaviorId
  );
  if (index > -1) {
    selectedBehaviors.value.splice(index, 1);
  } else {
    selectedBehaviors.value.push({ behavior_id: behaviorId });
  }
};
const handleSave = async () => {
  const res = await useSaveMood().save_mood({
    userid: appStore.userid,
    moods: JSON.stringify(selectedMoods.value),
    behavior_ids: JSON.stringify(
      selectedBehaviors.value.map((item) => item.behavior_id)
    ),
    notes: notes.value,
  });
  if (res?.code === 0) {
    uni.showToast({
      title: "保存成功",
      icon: "success",
      duration: 2000,
    });
    setTimeout(() => {
      uni.navigateBack({
        delta: 1,
      });
    }, 2000);
  }
};

const navigateToManageMood = () => {
  uni.navigateTo({
    url: "/pages/manage/manageMood",
  });
};
const navigateToManageBehavior = () => {
  uni.navigateTo({
    url: "/pages/manage/manageBehavior",
  });
};
const handleCollapse = (index: number) => {};
onMounted(async () => {
  await get_config();
  await get_behavior_icons();
  await init_mood_categories();
  await init_behavior_groups();
});
</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";
.guide-container {
  .get-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: auto;
    color: $primary-color;
    font-weight: 700;
    width: 100rpx;
    border-bottom: 1px solid $primary-color;
  }
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .iconfont {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 48rpx;
  }
}

.button-container {
  margin: 40rpx 0;
  padding: 0 20rpx;

  .clear-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
    color: white;
    border-radius: 40rpx;
    font-size: 32rpx;
    transition: all 0.3s ease;

    &:active {
      opacity: 0.9;
      transform: scale(0.98);
    }
  }
}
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
        border-radius: 50%;
        &.selected {
          background-color: $primary-color;
        }
      }
      image {
        width: 100%;
        height: 100%;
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
}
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
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10rpx;

        .iconfont {
          font-size: 40rpx;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(#000, 0.05);
          border-radius: 50%;
          width: 40rpx;
          height: 40rpx;
        }
      }
    }

    &-list {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 10rpx;
    }
  }

  .behavior-item {
    &-content {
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
}
.notes-container {
  position: relative;
  background: #f8f8f8;
  border-radius: 16rpx;

  .notes-input {
    width: auto;
    min-height: 200rpx;
    padding: 20rpx;
    font-size: 28rpx;
    line-height: 1.5;
    border: 0;
    border-radius: 12rpx;
    transition: border-color 0.3s ease;

    &:focus {
      border-color: $primary-color;
      box-shadow: 0 0 8rpx rgba($primary-color, 0.2);
    }
  }

  .word-count {
    position: absolute;
    right: 30rpx;
    bottom: 30rpx;
    font-size: 24rpx;
    color: #999;
    padding: 4rpx 12rpx;
    border-radius: 8rpx;
  }
}
.button-container {
  margin: 40rpx 0;
  padding: 0 20rpx;

  .save-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
    color: white;
    border-radius: 40rpx;
    font-size: 32rpx;
    transition: all 0.3s ease;

    &:active {
      opacity: 0.9;
      transform: scale(0.98);
    }

    &[disabled] {
      background: #cccccc;
      opacity: 0.7;
    }
  }
}
</style>
