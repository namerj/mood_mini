<template>
  <view class="page-container">
    <view class="chat-container">
      <!-- 聊天消息列表 -->
      <view
        class="message-list"
        ref="messageListRef"
      >
        <view
          v-for="msg in messages"
          :key="msg.message_id"
          :class="['message-item', msg.role === 0 ? 'right' : 'left']"
        >
          <!-- AI消息框 role === 1 -->
          <template v-if="msg.role === 1">
            <image
              class="avatar"
              :src="getRoleIconById(session.ai_role)"
              mode="aspectFit"
            />
          </template>
          <view v-if="msg.role === 1" class="message-content">
            <view class="message-bubble left">
              <text>{{ msg.content }}</text>
            </view>
            <view class="timestamp">{{ msg.timestamp }}</view>
          </view>
          <view v-if="msg.role === 0" class="message-content">
            <view class="message-bubble right">
              <text>{{ msg.content }}</text>
            </view>
            <view class="timestamp">{{ msg.timestamp }}</view>
          </view>
          <!-- 用户消息框 role === 0 -->
          <template v-if="msg.role === 0">
            <image
              class="avatar"
              src="/static/image/avatar/user.png"
              mode="aspectFit"
            />
          </template>
        </view>
      </view>

      <!-- 输入区域 -->
      <view class="input-container">
        <view class="input-area">
          <input
            class="input"
            v-model="inputMessage"
            @confirm="handleSendMessage"
            @keyboardheightchange="handleKeyboardHeightChange"
            adjust-position="{{true}}"
          />
          <view class="send-button" @click="handleSendMessage">
            <icon class="iconfont icon-send"></icon>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import { ref, nextTick, getCurrentInstance } from "vue";
import { onReady, onShow } from "@dcloudio/uni-app";
import { useAppStore } from "@/stores/app";
import { useGetChatMessages } from "@/api/get_chat_messages";
import { getRoleIconById } from "./roles";
import { useSendMessage } from "@/api/send_message";

const appStore = useAppStore();
const messages = ref<any>([]);
const session = ref<any>({});
const keyboardHeight = ref(0);
const inputMessage = ref("");

const send_message = async () => {
  try {
    const stream = await useSendMessage().send_message({
      userid: appStore.userid,
      session_id: session.value.session_id,
      message: inputMessage.value,
      context_length: "10",
      use_profile: "true",
      streaming: true,
    });

    // 添加用户消息到列表
    messages.value.push({
      role: 0,
      content: inputMessage.value,
    });

    // 创建 AI 回复消息
    const aiMessage = ref({
      role: 1,
      content: "",
      message_id: Date.now() + 1,
    });
    messages.value.push(aiMessage.value);

    stream.onMessage((data) => {
      console.log(data, "received message");
      // 累积更新 AI 回复内容
      if (data && data.content) {
        aiMessage.value.content += data.content;
      }
      // 强制更新数组
      messages.value = [...messages.value];
    });

    stream.onError((error) => {
      console.error("发生错误：", error);
    });
  } catch (error) {
    console.error("发送消息失败：", error);
    uni.showToast({
      title: "发送失败",
      icon: "none",
    });
  }
};
const messageListRef = ref(null);

const scrollToBottom = () => {
  nextTick(() => {
    const query = uni.createSelectorQuery().in(getCurrentInstance());

    // 第一步：获取滚动容器高度
    query
      .select(".message-list")
      .boundingClientRect((rect) => {
        // 第二步：获取滚动内容高度
        query
          .select(".message-list")
          .scrollOffset((res) => {
            // 第三步：执行滚动
            uni.pageScrollTo({
              scrollTop: res.scrollHeight,
              duration: 0,
              selector: ".message-list",
            });
          })
          .exec();
      })
      .exec();
  });
};

const handleKeyboardHeightChange = (e: any) => {
  keyboardHeight.value = e.detail.height;
  if (e.detail.height > 0) {
    scrollToBottom();
  }
};

// 在发送消息后也触发滚动
const handleSendMessage = async () => {
  if (inputMessage.value.trim()) {
    await send_message();
    inputMessage.value = "";
    scrollToBottom();
  }
};

const get_chat_messages = async () => {
  const res = await useGetChatMessages().get_chat_messages({
    userid: appStore.userid,
    page: "1",
    page_size: "20",
    session_id: appStore.session.session_id,
  });
  if (res?.code == 0) {
    appStore.setSession(res.data.session);
    session.value = res.data.session;
    messages.value = res?.data?.messages;
  }
};
onReady(async () => {
  uni.setNavigationBarTitle({
    title: appStore.session?.ai_role_name,
  });
});
onShow(async () => {
  await get_chat_messages();
  scrollToBottom();
});
</script>
<style scoped lang="scss">
@import "@/styles/common.scss";
.page-container {
  height: auto;
}
.chat-container {
  background-color: #fff;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  height: 100vh;

  .message-list {
    padding: 20rpx;
    padding-bottom: 100rpx;
    box-sizing: border-box;
    .message-item {
      display: flex;
      align-items: center;
      margin-bottom: 20rpx;
      .timestamp {
        text-align: center;
        color: #999;
        font-size: 12px;
        padding: 8px;
      }
      &.left {
        justify-content: flex-start;
        .avatar {
          margin-right: 12rpx;
        }
        .message-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
      }

      &.right {
        justify-content: flex-end;
        .avatar {
          margin-left: 12rpx;
        }
        .message-content {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }
      }
    }
  }

  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #eee;
  }

  .message-content {
    max-width: 70%;
  }
  .message-bubble {
    padding: 20rpx;
    border-radius: 16px; /* 增大圆角 */
    line-height: 1.4;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08); /* 添加柔和阴影 */
    color: #333;

    &.left {
      background-color: rgba($primary-color, 0.5);
      border-bottom-left-radius: 4px;
      box-shadow: 2px 2px 6px rgba(142, 36, 170, 0.1);
    }

    &.right {
      background-color: rgba(#e6e6f9, 0.8);
      border-bottom-right-radius: 4px;
      box-shadow: -2px 2px 6px rgba(0, 0, 0, 0.05);
    }
  }
}

.input-container {
  position: fixed;
  bottom: 0;
  /* 添加键盘高度适配 */
  padding-bottom: calc(
    20rpx + env(safe-area-inset-bottom) + var(--keyboard-height)
  );
  transition: padding-bottom 0.3s ease;
  left: 0;
  right: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  border-top: 1px solid #eee;
  background-color: #fff;
  box-sizing: border-box;

  .input-area {
    background: #f8f8f8;
    display: flex;
    align-items: center;
    flex: 1;
    height: 80rpx;
    border-radius: 40rpx;
    border: 0;

    .input {
      flex: 1;
      border: 0;
      height: 80rpx;
      line-height: 80rpx;
      box-sizing: border-box;
      margin: 0 24rpx;
      padding: 0;
      width: 100%;
    }
  }

  .send-button {
    color: $primary-color;
    margin-right: 24rpx;
    .iconfont {
      font-size: 48rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
