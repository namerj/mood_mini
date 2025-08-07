<template>
  <view class="container">
    <view class="timeline-container">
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
  </view>
</template>
<script setup lang="ts">
import { onLoad, onShow } from "@dcloudio/uni-app";
import { ref } from "vue";
import { useGetUserMoodHistory } from "@/api/get_user_mood_history";
import { formatDate } from "@/utils/util";
import { useAppStore } from "@/stores/app";

const appStore = useAppStore();
const params = ref("");
const records = ref([]);
const get_user_mood_history = async () => {
  const res = await useGetUserMoodHistory().get_user_mood_history({
    userid: appStore.userid,
    start_date: formatDate(new Date(params.value)),
    end_date: formatDate(new Date(params.value)),
  })
  if (res?.code === 0) {
    records.value = res.data.records;
  }
}
onLoad(async (options) => {
  params.value = options?.date;
  await get_user_mood_history();
  console.log(options, "options");
});
</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";

.container {
  position: relative;
  height: 100vh;
  overflow: scroll;
  padding: 32rpx;
  box-sizing: border-box;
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
</style>
