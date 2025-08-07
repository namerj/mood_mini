<template>
	<view class="scale-page">
		<MoodCard>
			<view class="header">测评量表</view>
			<view class="scale-list">
				<view v-for="(item, index) in scaleList" :key="index" class="scale-item">
					<view class="wrap">
						<text class="title">{{ item.name }}</text>
						<text class="count">{{ item.question_count }}道题</text>
					</view>
					<view @click="handleClick(item)" class="button">开始测评</view>
				</view>
			</view>
		</MoodCard>
	</view>
</template>
<script setup lang="ts">
import MoodCard from "@/components/MoodCard/index.vue";
import { ref } from "vue"
import { useGetPsychologicalScales } from "@/api/get_psychological_scales"
import { onLoad } from "@dcloudio/uni-app"
import { useAppStore } from "@/stores/app";

const appStore = useAppStore();
const scaleList = ref<any>([])

const get_psychological_scales = async () => {
	const res = await useGetPsychologicalScales().get_psychological_scales({
		userid: appStore.userid,
	});
	if (res?.code == 0) {
		scaleList.value = res.data.scales;
	}
}

const handleClick = (item: any) => {
	uni.navigateTo({
		url: `/pages/scale/scaleNotice?scale_id=${item.scale_id}`,
	})
}
onLoad(async () => {
	await get_psychological_scales()
})
</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";
.scale-page {
	padding: 20rpx;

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

	.scale-list {
		margin-top: 40rpx;
		background: #fff;
		border-radius: 16rpx;
		padding: 0 32rpx;

		.scale-item {
			padding: 32rpx 0;
			display: flex;
			align-items: center;
			justify-content: space-between;

			.left-content {
				flex: 1;
				min-width: 0;
				margin-right: 40rpx;
			}

			.title {
				font-size: 28rpx;
				color: #333;
				line-height: 1.5;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
			}

			.count {
				font-size: 24rpx;
				color: #999;
				margin-top: 8rpx;
			}

			.button {
				flex-shrink: 0;
				width: 160rpx;
				height: 56rpx;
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
		}
	}
}

.wrap {
	display: flex;
	flex-direction: column;
	gap: 8rpx;
	/* 原margin-right调整到父级 */
}

.scale-item {
	/* 保持原有flex布局 */
	align-items: center;

	.button {
		/* 添加垂直居中保障 */
		margin-left: 40rpx;
	}
}

.title {
	/* 移除nowrap限制 */
	white-space: normal;
}
</style>