<template>
  <view class="page-container">
    <MoodCard>
      <!-- 顶部服务板块 -->
      <view class="role-container">
        <view class="wrap">
          <view class="avatar-container">
            <image :src="currentRole.icon"></image>
          </view>
          <view class="title-container">
            <view @click="handleToggleRole" class="title">
              <text>{{ currentRole.name }}</text>
              <icon class="iconfont icon-down"></icon>
            </view>
            <view class="sub-title">{{ currentRole.title }}</view>
          </view>
        </view>
        <view class="count-container">
          <text>剩余对话：20次</text>
        </view>
      </view>
    </MoodCard>
    <!-- 角色切换弹窗 -->
    <view v-if="showRoleModal" class="role-modal">
      <view class="role-modal-list">
        <view
          v-for="role in roles"
          :key="role.id"
          :class="['list-item', role.class]"
          @click="handleSelectRole(role)"
        >
          <image :src="role.icon" class="role-icon"></image>
          <view class="wrap">
            <view class="role-name">{{ role.name }}</view>
            <view class="role-description">{{ role.description }}</view>
          </view>
        </view>
      </view>
    </view>
    <MoodCard>
      <!-- 上一次对话记录 -->
      <view class="last-card">
        <view v-if="sessions.length" class="wrap">
          <view class="text-container">
            <text class="last-text">上一次对话</text>
            <text class="content-text">{{ sessions[0]?.title }}</text>
            <text class="time-text">{{ sessions[0]?.updated_at }}</text>
          </view>
          <view class="continue-btn" @click="handleContinue">继续对话</view>
        </view>
        <view class="create-btn" @click="handleCreateChat">
          <text>新建对话</text>
          <icon class="iconfont icon-right"></icon>
        </view>
      </view>
    </MoodCard>
    <MoodCard>
      <!-- 推荐话题 -->
      <view class="recommend-card">
        <view class="header">推荐话题</view>
        <view class="content">
          <view class="topic-list">
            <view
              v-for="(topic, index) in topics"
              :key="index"
              class="list-item"
              @click="handleSelectTopic(topic)"
            >
              <view class="wrap">
                <view class="image-container">
                  <image :src="topic.icon"></image>
                </view>
                <view class="text-container">
                  <text class="topic-title">{{ topic.title }}</text>
                  <text class="topic-tag">{{ topic.tag }}</text>
                </view>
              </view>
              <icon class="iconfont icon-right"></icon>
            </view>
            <view @click="handleMoreTopic" class="more-btn">
              <text>更多话题</text>
              <icon class="iconfont icon-right"></icon>
            </view>
          </view>
        </view>
      </view>
    </MoodCard>
    <MoodCard>
      <view class="history-card">
        <view class="header">历史对话</view>
        <view class="content">
          <view class="session-list">
            <view
              v-for="session in sessions"
              class="list-item"
              @click="handleViewSession(session)"
              @longpress="handleSession(session)"
            >
              <view class="session-title" :class="getTitleClass(session)">{{
                session.title
              }}</view>
              <view class="session-message">{{
                session.last_message.content
              }}</view>
              <view class="session-time">{{ session.updated_at }}</view>
            </view>
          </view>
        </view>
      </view>
    </MoodCard>
    <!-- 长按编辑 -->
    <uni-popup ref="actionSheet" type="center" background-color="#fff">
      <view
        class="popup-content"
        style="position: fixed; bottom: 0; left: 0; right: 0"
      >
        <view class="popup-item" @click="handleEditSession">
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
    <!-- 更多话题 -->
    <uni-popup ref="topicSheet" type="bottom">
      <view
        class="drawer-content"
        style="position: fixed; bottom: 0; left: 0; right: 0"
      >
        <view class="drawer-header">
          <text class="drawer-title">更多话题</text>
          <text class="drawer-close" @tap="topicSheet.close()">×</text>
        </view>
        <scroll-view scroll-y class="drawer-body">
          <view
            v-for="(category, index) in topicList"
            :key="index"
            class="topic-category"
          >
            <view class="category-title">{{ category.title }}</view>
            <view class="topic-list">
              <view
                v-for="(item, idx) in category.items"
                :key="idx"
                class="topic-item"
                @tap="handleSelectTopic(item)"
              >
                <text class="topic-text">{{ item.name }}</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { nextTick, ref } from "vue";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import { useGetChatSessions } from "@/api/get_chat_sessions";
import { onShow } from "@dcloudio/uni-app";
import { useCreateChatSession } from "@/api/create_chat_session";
import { roles } from "./roles";
import uniPopup from "@dcloudio/uni-ui/lib/uni-popup/uni-popup.vue";
import { useManageChatSession } from "@/api/manage_chat_session";
import { time } from "echarts";

const appStore = useAppStore();
const actionSheet = ref<InstanceType<typeof uniPopup>>();

// 推荐话题数据
const topics = ref([
  {
    icon: "/static/image/avatar/avatar_girl.png",
    title: "给最近的我一些建议",
    tag: "情感心理",
    color: "#FFE9EC",
  },
  {
    icon: "/static/image/avatar/avatar_doctor.png",
    title: "分析我的MBTI优势",
    tag: "自我成长",
    color: "#E8F5E9",
  },
  {
    icon: "/static/image/avatar/avatar_cat.png",
    title: "塔罗牌今日运势",
    tag: "娱乐解压",
    color: "#F3E5F5",
  },
]);
const showRoleModal = ref(false);
const currentRole = ref(roles.value[0]);
const handleToggleRole = () => {
  showRoleModal.value = true;
};
const handleSelectRole = (role) => {
  currentRole.value = role;
  showRoleModal.value = false;
};
const handleContinue = () => {
  if (sessions.value[0]) {
    appStore.setSession({
      session_id: sessions.value[0].session_id,
      ai_role_name: sessions.value[0].ai_role_name,
    });
    uni.navigateTo({
      url: "/pages/companion/chat",
    });
  }
};
const handleCreateChat = async () => {
  appStore.setSession({
    ai_role_name: currentRole.value.name,
  });
  await create_chat_session();
  uni.navigateTo({
    url: "/pages/companion/chat",
  });
};
// 推荐话题
const topicSheet = ref<InstanceType<typeof uniPopup>>();
const showTopicDrawer = ref(false);
const topicList = [
  {
    title: "情感心理类",
    items: [
      { name: "回应最近开心的事" },
      { name: "疏导难过情绪" },
      { name: "人际关系诊断" },
    ],
  },
  {
    title: "自我成长类",
    items: [
      { name: "MBTI深度解析" },
      { name: "天赋优势评估" },
      { name: "职业规划建议" },
    ],
  },
  {
    title: "娱乐类",
    items: [
      { name: "塔罗牌占卜" },
      { name: "影视CP分析" },
      { name: "星座运势解读" },
    ],
  },
];
const handleMoreTopic = () => {
  topicSheet.value?.open();
};

const getTitleClass = (session) => {
  if (session.ai_role == 1) {
    return "ai-role-name1";
  }
  if (session.ai_role == 2) {
    return "ai-role-name2";
  }
  if (session.ai_role == 3) {
    return "ai-role-name3";
  }
};

const create_chat_session = async () => {
  const res = await useCreateChatSession().create_chat_session({
    userid: appStore.userid,
    ai_role: currentRole.value.id,
  });
  if (res?.code == 0) {
    appStore.setSession({
      session_id: res.data.session_id,
      ai_role: currentRole.value.id,
      title: res.data.title,
    });
  }
};
const handleSelectTopic = async () => {
  // await create_chat_session();
  // uni.navigateTo({
  //   url: "/pages/companion/chat",
  // });
  uni.showToast({
    title: "功能开发中",
    icon: "none",
    duration: 1000,
  });
};

const sessions = ref([]);
const get_chat_sessions = async () => {
  const res = await useGetChatSessions().get_chat_sessions({
    userid: appStore.userid,
    page: "1",
    page_size: "20",
  });
  if (res?.code == 0) {
    sessions.value = res.data.sessions;
  }
};

const handleViewSession = async (session) => {
  appStore.setSession({
    session_id: session.session_id,
    ai_role_name: session.ai_role_name,
  });
  uni.navigateTo({
    url: "/pages/companion/chat",
  });
};
const handleSession = async (session: any) => {
  appStore.setSession({
    title: session.title,
    session_id: session.session_id,
  });
  actionSheet.value?.open();
};
const handleEditSession = async () => {
  const session = appStore.session;
  // 处理编辑会话逻辑
  uni.showModal({
    title: "编辑会话",
    content: `${session.title}`,
    inputType: "text",
    editable: true,
    success: async ({ confirm, cancel, content }) => {
      if (confirm) {
        const res = await useManageChatSession().manage_chat_session({
          userid: appStore.userid,
          title: content,
          action: "update_title",
          session_id: session.session_id,
        });
        if (res?.code == 0) {
          await get_chat_sessions();
          uni.showToast({
            title: "修改成功",
            icon: "success",
            duration: 1000,
          });
          actionSheet.value?.close();
        }
      }
    },
  });
  actionSheet.value?.close();
};
const showDeleteConfirm = async () => {
  const session = appStore.session;
  // 处理删除会话逻辑
  uni.showModal({
    title: "确认删除",
    content: "删除后无法恢复，请谨慎操作",
    success: async ({ confirm, cancel, content }) => {
      if (confirm) {
        const res = await useManageChatSession().manage_chat_session({
          userid: appStore.userid,
          title: session.title,
          action: "delete",
          session_id: session.session_id,
        });
        if (res?.code == 0) {
          await get_chat_sessions();
          uni.showToast({
            title: "删除成功",
            icon: "success",
            duration: 1000,
          });
          actionSheet.value?.close();
        }
      }
    },
  });
};
onShow(async () => {
  actionSheet.value?.close();
  await get_chat_sessions();
});
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";

.role-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  .wrap {
    display: flex;
    align-items: center;
  }
  .avatar-container {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    overflow: hidden;
    background: #f0f0f0;
    margin-right: 20rpx;
    image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  .title-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    text-align: center;
    .title {
      font-size: 32rpx;
      font-weight: bold;
      margin-bottom: 8rpx;
      display: flex;
      align-items: center;
      line-height: 1;
    }
    .iconfont {
      font-size: 32rpx;
      margin-left: 12rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .sub-title {
      font-size: 24rpx;
      color: #999;
    }
  }
  .count-container {
    font-size: 24rpx;
    color: #6aff6a;
    text-align: center;
  }
}

.role-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(#fff, 0.9);
  z-index: 999;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 100rpx;

  .role-modal-list {
    width: 90%;
  }

  .list-item {
    border-radius: 64rpx 64rpx 64rpx 0;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    transition: transform 0.2s;
    margin-bottom: 20rpx;
    padding: 40rpx;
    box-sizing: border-box;

    &:active {
      transform: scale(0.95);
    }

    .role-icon {
      flex-shrink: 0;
      width: 100rpx;
      height: 100rpx;
      margin-right: 20rpx;
    }

    .role-name {
      font-size: 36rpx;
      color: #000;
      font-weight: 700;
    }

    .role-description {
      font-size: 28rpx;
      color: #000;
    }
  }

  .role-friend {
    background: $linear-gradient-primary;
  }

  .role-cat {
    background: $linear-gradient-yellow;
  }

  .role-doctor {
    background: $linear-gradient-green;
  }
}

@keyframes tail-wag {
  0%,
  100% {
    transform: rotate(-5deg);
  }
  50% {
    transform: rotate(5deg);
  }
}

@keyframes heartbeat {
  0%,
  100% {
    transform: scaleX(1);
  }
  50% {
    transform: scaleX(1.2);
  }
}

.last-card {
  display: flex;
  flex-direction: column;
  border-radius: 16rpx;
  .wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 40rpx;
  }

  .text-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    text-align: center;
    .last-text {
      font-size: 36rpx;
      font-weight: bold;
      margin-bottom: 16rpx;
    }
    .content-text {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 16rpx;
    }
    .time-text {
      font-size: 24rpx;
      color: #999;
    }
  }
  .continue-btn {
    color: $primary-color;
    padding: 12rpx 24rpx;
    border: 1px solid $primary-color;
    border-radius: 999rpx;
    font-size: 24rpx;
  }
  .create-btn {
    color: #fff;
    padding: 24rpx;
    background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
    border-radius: 999rpx;
    font-size: 32rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    .iconfont {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-left: 12rpx;
    }
  }
}

.recommend-card {
  .topic-list {
    .list-item {
      padding: 24rpx;
      border-radius: 36rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20rpx;
      &:nth-of-type(1) {
        background: $linear-gradient-primary;
      }
      &:nth-of-type(2) {
        background: $linear-gradient-yellow;
      }
      &:nth-of-type(3) {
        background: $linear-gradient-green;
      }
      .wrap {
        display: flex;
        align-items: center;
      }
      .image-container {
        width: 60rpx;
        height: 60rpx;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 20rpx;
        image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
      .text-container {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        .topic-title {
          font-size: 28rpx;
        }

        .topic-tag {
          font-size: 24rpx;
          color: rgba(0, 0, 0, 0.6);
        }
      }

      .iconfont {
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }

    .more-btn {
      color: #fff;
      padding: 24rpx;
      background: linear-gradient(90deg, $primary-color 0%, #e6e6f9 100%);
      border-radius: 999rpx;
      font-size: 32rpx;
      margin-top: 40rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      .iconfont {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-left: 12rpx;
      }
    }
  }
}
.button-group {
  display: flex;
  gap: 20rpx;
  margin-top: 32rpx;

  .primary-btn {
    background: #ff8a98;
    color: white;
    flex: 1;
  }

  .secondary-btn {
    border: 1px solid #ff8a98;
    color: #ff8a98;
    flex: 1;
  }
}

.history-card {
  .session-list {
    .list-item {
      padding: 24rpx;
      border-radius: 32rpx 32rpx 32rpx 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      margin-bottom: 20rpx;
      height: 130rpx;
      background: rgba(#000, 0.05);
      overflow: hidden;
      &:active {
        transform: scale(0.95);
      }
      .session-title {
        font-size: 32rpx;
        color: #000;
        margin-bottom: 8rpx;
        padding: 4rpx 12rpx;
        border-radius: 16rpx 16rpx 16rpx 0;
      }
      .ai-role-name1 {
        background: $linear-gradient-primary;
      }
      .ai-role-name2 {
        background: $linear-gradient-yellow;
      }
      .ai-role-name3 {
        background: $linear-gradient-green;
      }
      .session-message {
        font-size: 28rpx;
        color: #333;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
        overflow: hidden;
        margin-bottom: 8rpx;
      }

      .session-time {
        font-size: 24rpx;
        color: #666;
      }
    }
  }
}

.popup-content {
  background-color: #fff;
  border-radius: 24rpx 24rpx 0rpx 0rpx;
}

.popup-item {
  width: 100%;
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

.drawer-content {
  background-color: #fff;
  border-radius: 24rpx 24rpx 0 0;
  min-height: 300rpx;
  padding: 32rpx;

  .drawer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32rpx;
  }

  .drawer-title {
    font-size: 32rpx;
    font-weight: bold;
  }

  .drawer-close {
    font-size: 40rpx;
    color: #999;
    padding: 0 20rpx;
  }

  .drawer-body {
    max-height: 60vh;
  }

  .topic-category {
    margin-bottom: 32rpx;
    &:nth-of-type(1) {
      .topic-list {
        .topic-item {
          background: $linear-gradient-primary;
        }
      }
    }
    &:nth-of-type(2) {
      .topic-list {
        .topic-item {
          background: $linear-gradient-yellow;
        }
      }
    }
    &:nth-of-type(3) {
      .topic-list {
        .topic-item {
          background: $linear-gradient-green;
        }
      }
    }
    .category-title {
      font-size: 28rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 24rpx;
    }
  }

  .topic-list {
    display: flex;
    flex-wrap: wrap;
    gap: 20rpx;
    .topic-item {
      padding: 12px 16px;
      margin-bottom: 10px;
      border-radius: 999rpx;
      transition: all 0.3s ease;
      display: flex;
      justify-content: flex-start;
      align-items: center;

      &:active {
        transform: scale(0.98);
        background: linear-gradient(
          to right,
          rgba(240, 240, 240, 0.9),
          rgba(250, 250, 250, 0.98)
        );
      }

      .topic-text {
        font-size: 14px;
        color: #333;
        line-height: 1.4;
      }
    }
  }
}
</style>
