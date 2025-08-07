<template>
  <view class="page-container">
    <MoodCard>
      <!-- 量表标题 -->
      <view class="header">
        {{ scaleData.name }}
      </view>

      <!-- 题目列表 -->
      <scroll-view scroll-y class="question-list">
        <view v-for="(question, index) in scaleData.questions" :key="question.question_id" class="question-item">
          <text class="question-index">第{{ index + 1 }}题）</text>
          <text class="question-content">{{ question.content }}</text>

          <!-- 选项列表 -->
          <view class="options-container">
            <view v-for="option in question.options" :key="option.value" class="option-item" :class="{
              selected: selectedAnswersMap(question.question_id)(option.value),
            }" @click="selectAnswer(question.question_id, option.value)">
              <text class="option-text">{{ option.text }}</text>
              <text class="option-value">({{ option.value }}分)</text>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- 提交按钮 -->
      <view class="footer">
        <button class="submit-btn" @click="handleSubmit">提交评估</button>
      </view>
    </MoodCard>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from "vue";
import MoodCard from "@/components/MoodCard/index.vue";
import { onLoad } from "@dcloudio/uni-app";
import { useGetScaleDetail } from "@/api/get_scale_detail";
import { useAppStore } from "@/stores/app";
import { useSubmitScaleAssessment } from "@/api/submit_scale_assessment";

const scale_id = ref("");
onLoad((options) => {
  console.log(options, "options");
  if (!options?.scale_id) {
    uni.showToast({
      title: "缺少量表ID参数",
      icon: "none",
    });
    uni.navigateBack();
  }
  scale_id.value = options?.scale_id;
  get_scale_detail();
});

const appStore = useAppStore();
const scaleData = reactive({
  name: "",
  description: "",
  questions: [] as any[],
});
const get_scale_detail = async () => {
  try {
    const response = await useGetScaleDetail().get_scale_detail({
      userid: appStore.userid,
      scale_id: scale_id.value, // 从路由参数获取
    });
    Object.assign(scaleData, response?.data.scale);
  } catch (err) {
    console.error("获取量表详情失败:", err);
  }
};

const selectedAnswers = reactive<Array<{ question_id: number; value: number }>>(
  []
);

const selectAnswer = (questionId: number, value: number) => {
  const index = selectedAnswers.findIndex(
    (item) => item.question_id === questionId
  );
  if (index > -1) {
    selectedAnswers[index].value = value;
  } else {
    selectedAnswers.push({ question_id: questionId, value });
  }
};

const selectedAnswersMap = computed(() => {
  return (questionId: number) => {
    return (optionValue: number) => {
      return selectedAnswers.some(
        (item) => item.question_id === questionId && item.value === optionValue
      );
    };
  };
});

// 更新提交处理逻辑
const handleSubmit = async () => {
  try {
    // 校验是否完成所有题目
    if (selectedAnswers.length !== scaleData.questions.length) {
      uni.showToast({
        title: "请完成所有题目后再提交",
        icon: "none",
      });
      return;
    }
    const res = await useSubmitScaleAssessment().submit_scale_assessment({
      userid: appStore.userid,
      scale_id: scale_id.value,
      answers: selectedAnswers,
    });
    if (res?.code === 0) {
      const queryParams = Object.keys(res.data.result)
        .map((key) => `${key}=${encodeURIComponent(res.data.result[key])}`)
        .join("&");
      uni.showToast({
        title: "提交成功",
        icon: "success",
      });
      uni.navigateTo({
        url: `/pages/home/scaleResult?${queryParams}`,
      });
    }
  } catch (err) {
    console.error("提交失败:", err);
    uni.showToast({
      title: "提交失败，请重试",
      icon: "none",
    });
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";

.question-list {
  flex: 1;
}

.question-item {
  margin-bottom: 40rpx;
  padding: 20rpx;
  background: #fff;
  border-radius: 16rpx;

  .question-index {
    display: inline;
    font-size: 24rpx;
    color: #333;
  }

  .question-content {
    display: inline;
    font-size: 24rpx;
    color: #333;
    margin: 15rpx 0;
    line-height: 1.5;
  }
}

.options-container {
  margin-top: 20rpx;
}

.option-item {
  padding: 20rpx;
  margin: 10rpx 0;
  border: 2rpx solid #eee;
  border-radius: 12rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &.selected {
    border-color: $primary-color;
    background: #ffe7ef;
  }

  .option-text {
    font-size: 28rpx;
    color: #333;
    flex: 1;
  }

  .option-value {
    font-size: 24rpx;
    color: $primary-color;
    margin-left: 20rpx;
  }
}

.footer {
  padding: 20rpx;

  .submit-btn {
    background: $primary-color;
    color: white;
    border-radius: 50rpx;
    font-size: 32rpx;
  }
}
</style>
