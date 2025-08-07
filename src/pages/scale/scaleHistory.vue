<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">
        <text class="title">测评历史记录</text>
      </view>

      <view class="history-list">
        <view
          v-for="(item, index) in historyList"
          :key="index"
          class="history-item"
        >
          <text class="scale-name">{{ item.scale_name }}</text>
          <text class="time">{{ item.completed_at }}</text>
          <text class="label">得分: {{ item.result.total_score }}</text>
          <text class="label">水平: {{ item.result.level }}</text>
          <text class="label">建议: {{ item.result.interpretation }}</text>
        </view>

        <view v-if="!historyList.length" class="empty-tip">
          <text>暂无历史测评记录</text>
        </view>
      </view>
    </MoodCard>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useGetUserAssessments } from "@/api/get_user_assessments";

const appStore = useAppStore();
const historyList = ref<Array<any>>([]);
onMounted(async () => {
  const res = await useGetUserAssessments().get_user_assessments({
    userid: appStore.userid,
  });

  if (res?.code === 0) {
    historyList.value = res.data.assessments;
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
.history-item {
  padding: 24rpx;
  margin-bottom: 24rpx;
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 16rpx;

  .scale-name {
    font-size: 32rpx;
    color: #333;
    font-weight: 500;
  }

  .time {
    font-size: 24rpx;
    color: #999;
  }

  .label {
    font-size: 28rpx;
    color: #000000;
    margin-top: 8rpx;
  }
}

.empty-tip {
  text-align: center;
  padding: 48rpx 0;
  color: #ccc;
  font-size: 28rpx;
  
  &::before {
    content: '😊';
    display: block;
    font-size: 48rpx;
    margin-bottom: 16rpx;
  }
}
</style>
