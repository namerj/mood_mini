<template>
  <view class="mood-picker" @click="triggerClick">
    <picker
      :mode="mode"
      :value="value"
      :range="range"
      @change="handleChange"
      @cancel="handleCancel"
      :disabled="disabled"
    >
      <view class="picker-content">
        <!-- <text :class="['selected-value', !value && 'placeholder']">
          {{ value || placeholder }}
        </text> -->
        <text v-if="value" class="value">{{ value }}</text>
        <text v-else class="placeholder"> {{ placeholder }}</text>
        <icon
          :class="[
            'iconfont',
            { 'icon-caret-down': !isRotate },
            { 'icon-caret-up': isRotate },
          ]"
        ></icon>
      </view>
    </picker>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";

const props = defineProps({
  mode: {
    type: String,
    default: "selector",
  },
  value: {
    type: [String, Number],
    default: "",
  },
  range: {
    type: Array,
  },
  placeholder: {
    type: String,
    default: "请选择",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});
const isRotate = ref(false);
const triggerClick = () => {
  isRotate.value = !isRotate.value;
};
const emit = defineEmits(["change"]);
const handleChange = (e: any) => {
  isRotate.value = false;
  emit("change", e.detail.value);
};
const handleCancel = () => {
  isRotate.value = false;
};
</script>

<style scoped lang="scss">
@import "@/styles/common.scss";
</style>
