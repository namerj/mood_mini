<template>
  <view class="page-container">
    <!-- 当前评测进度 -->
    <view class="progress-section">
      <text class="section-title">当前评测进度</text>
      <view class="progress-bar">
        <view
          class="progress"
          :style="{ width: (completedTests / totalTests) * 100 + '%' }"
        ></view>
      </view>
      <view class="wrap">
        <view class="progress-text">已完成 {{ completedTests }} 项</view>
        <view class="total-text">总共 {{ totalTests }} 项</view>
      </view>
    </view>

    <!-- 测评列表 -->
    <view class="test-list">
      <view v-for="test in tests" :key="test.id" class="test-item">
        <view class="test-info">
          <image :src="test.icon" class="test-icon" />
          <view class="test-details">
            <view class="test-name">{{ test.name }}</view>
            <view class="test-time">
              推荐完成时间：{{ test.recommendedTime }}
            </view>
          </view>
        </view>
        <view
          v-if="test.status === 'todo'"
          class="start-btn"
          @click="startTest(test.id)"
        >
          开始测评
        </view>
        <text v-else class="completed-tag">已完成</text>
      </view>
    </view>

    <!-- 全部测评表 -->
    <view class="all-tests-section">
      <text class="section-title">全部测评表</text>
      <view class="test-grid">
        <view
          v-for="category in testCategories"
          :key="category.id"
          class="category-item"
        >
          <image :src="category.icon" class="category-icon" />
          <text class="category-name">{{ category.name }}</text>
        </view>
      </view>
    </view>

    <!-- 历史评测报告 -->
    <view class="history-section">
      <text class="section-title">历史评测报告</text>
      <view class="history-list">
        <view
          v-for="report in historyReports"
          :key="report.id"
          class="report-item"
        >
          <view class="wrap">
            <view class="report-name">{{ report.name }}</view>
            <view class="report-date">{{ report.date }}</view>
          </view>
          <view class="view-btn" @click="viewReport(report.id)">
            查看结果
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";

// 测评进度数据
const completedTests = ref(3);
const totalTests = ref(4);

// 测评列表数据
const tests = ref([
  {
    id: 1,
    name: "产前抑郁评估",
    recommendedTime: "5-10 分钟",
    icon: "/static/image/icons/心理测评.svg",
    status: "completed",
  },
  {
    id: 2,
    name: "焦虑水平测试",
    recommendedTime: "8-12 分钟",
    icon: "/static/image/icons/心理测评.svg",
    status: "completed",
  },
  {
    id: 3,
    name: "睡眠质量评估",
    recommendedTime: "3-5 分钟",
    icon: "/static/image/icons/心理测评.svg",
    status: "completed",
  },
  {
    id: 4,
    name: "压力水平评估",
    recommendedTime: "6-8 分钟",
    icon: "/static/image/icons/心理测评.svg",
    status: "todo",
  },
]);

// 测评分类数据
const testCategories = ref([
  {
    id: 1,
    name: "心理健康评测",
    icon: "/static/image/icons/心理测评.svg",
  },
  {
    id: 2,
    name: "性格倾向评测",
    icon: "/static/image/icons/心理测评.svg",
  },
  {
    id: 3,
    name: "情绪测评",
    icon: "/static/image/icons/心理测评.svg",
  },
  {
    id: 4,
    name: "工作压力评测",
    icon: "/static/image/icons/心理测评.svg",
  },
]);

// 历史报告数据
const historyReports = ref([
  {
    id: 1,
    name: "焦虑水平测试",
    date: "10月25日",
  },
  {
    id: 2,
    name: "产前抑郁评估",
    date: "9月25日",
  },
]);

// 开始测评
const startTest = (testId: number) => {
  // 实现开始测评逻辑
};

// 查看报告
const viewReport = (reportId: number) => {
  // 实现查看报告逻辑
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";

.progress-section {
  margin-bottom: 40rpx;

  .progress-bar {
    height: 20rpx;
    background-color: #f5f5f5;
    border-radius: 10rpx;
    margin: 10rpx 0;

    .progress {
      height: 100%;
      background-color: $primary-color;
      border-radius: 10rpx;
      transition: width 0.3s;
    }
  }

  .wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10rpx;
    .progress-text {
      font-size: 24rpx;
      color: #999;
    }
    .total-text {
      font-size: 24rpx;
      color: #999;
    }
  }
}

.test-list {
    margin-bottom: 40rpx;
  .test-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx;
    margin-bottom: 20rpx;
    background-color: #fff;
    border-radius: 10rpx;

    .test-info {
      display: flex;
      align-items: center;

      .test-icon {
        width: 80rpx;
        height: 80rpx;
        margin-right: 20rpx;
        border: 2px solid $primary-color;
        border-radius: 32rpx;
      }

      .test-details {
        .test-name {
          font-size: 28rpx;
          color: #333;
        }

        .test-time {
          font-size: 24rpx;
          color: #999;
          margin-top: 10rpx;
        }
      }
    }

    .start-btn {
      padding: 10rpx 30rpx;
      background-color: $primary-color;
      color: #fff;
      border-radius: 30rpx;
      font-size: 26rpx;
    }

    .completed-tag {
      font-size: 26rpx;
      color: $primary-color;
    }
  }
}

.test-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  margin-top: 20rpx;
  margin-bottom: 40rpx;

  .category-item {
    background-color: #fff;
    padding: 30rpx;
    background: linear-gradient(135deg, $primary-color 0%, #e6e6f9 100%);
    border-radius: 32rpx;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .category-icon {
      width: 100rpx;
      height: 100rpx;
      margin-bottom: 10rpx;
    }

    .category-name {
      font-size: 26rpx;
      color: #fff;
    }
  }
}

.history-section {
  .report-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx;
    margin-bottom: 20rpx;
    background-color: #fff;
    border-radius: 10rpx;

    .report-name {
      font-size: 28rpx;
      color: #333;
    }

    .report-date {
      font-size: 24rpx;
      color: #999;
    }

    .view-btn {
      padding: 10rpx 30rpx;
      color: $primary-color;
      border: 2px solid $primary-color;
      border-radius: 30rpx;
      font-size: 26rpx;
    }
  }
}

.section-title {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 20rpx;
}
</style>
