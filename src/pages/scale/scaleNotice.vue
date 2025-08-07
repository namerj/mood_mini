<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">测评说明</view>
      <view class="content">
        爱丁堡产后抑郁量表（Edinburgh Postnatal Depression Scale,
        EPDS）是目前国际上应用最广泛、最重要的一种用于筛查产后抑郁症状的自评量表。主要用于识别可能患有产后抑郁症的母亲。它不是诊断工具，而是帮助发现哪些人需要进一步的评估和支持。早期发现至关重要，可以帮助及时提供支持和治疗，防止症状恶化。
      </view>
      <view class="header">注意事项</view>
      <view class="content">
        <view class="list">
          <view class="list-item">
            1. 请在安静，不受打扰的环境下完成测评
          </view>
          <view class="list-item">
            2. 测评过程约需 8-12 分钟
          </view>
          <view class="list-item">
            3. 请根据实际情况如实回答，答案无对错之分
          </view>
        </view>
      </view>
      <view @click="handleClick" class="button">开始测评</view>
    </MoodCard>
  </view>
</template>
<script setup lang="ts">
import MoodCard from "@/components/MoodCard/index.vue";
import { onLoad, onShow } from "@dcloudio/uni-app";
import { ref } from "vue"

const scale_id = ref("");
onLoad((options) => {
  scale_id.value = options?.scale_id;
})

const handleClick = () => {
  uni.navigateTo({
    url: `/pages/scale/scaleDetail?scale_id=${scale_id.value}`
  })
}

</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";

.content {
  margin-bottom: 24rpx;
}

.button {
  margin: auto;
  width: 80%;
  height: 80rpx;
  background: $primary-color;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 26rpx;

  &:active {
    opacity: 0.8;
  }
}
</style>