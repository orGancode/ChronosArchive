<template>
	<view class="container" :style="themeStyle">
	  <view class="blob blob-1"></view>
	  <view class="blob blob-2"></view>
  
	  <view class="clock-section">
		<text class="time-text">{{ currentTime }}</text>
		<view class="shichen-box">
		  <text class="shichen-label">{{ shichenName }}</text>
		  <view class="shichen-progress-bar">
			<view class="dot" :style="{ left: shichenProgress + '%' }"></view>
		  </view>
		</view>
	  </view>
  
	  <view class="bottom-card" @click="openGua">
		<view class="card-content">
		  <text class="gua-title">今日 · {{ guaName }}</text>
		  <text class="gua-tips">点击启封今日生活指南</text>
		</view>
	  </view>
	</view>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from 'vue';
  
  const currentTime = ref('00:00');
  const shichenName = ref('子时');
  const guaName = ref('大有');
  const shichenProgress = ref(0);
  
  // 模拟每秒更新时间
  const updateTime = () => {
	const now = new Date();
	currentTime.value = now.toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' });
	// 这里可以接入之前写的 getShikongData 函数计算时辰进度
	shichenProgress.value = (now.getMinutes() / 60) * 100; 
  };
  
  onMounted(() => {
	updateTime();
	setInterval(updateTime, 1000);
  });
  
  // 根据时间动态计算背景色（赛博禅意配色）
  const themeStyle = computed(() => {
	const hour = new Date().getHours();
	if (hour >= 19 || hour < 5) return '--bg-color: #0a0a0c; --accent-color: #4a148c;'; // 夜间：深紫
	return '--bg-color: #f0f2f5; --accent-color: #c04851;'; // 日间：宣纸白+朱砂红
  });
  </script>
  
  <style scoped>
  .container {
	position: relative;
	width: 100vw;
	height: 100vh;
	background-color: var(--bg-color);
	overflow: hidden;
	transition: background-color 2s ease;
  }
  
  /* 流体动画色块 */
  .blob {
	position: absolute;
	filter: blur(80px);
	border-radius: 50%;
	opacity: 0.5;
	z-index: 1;
	animation: move 20s infinite alternate;
  }
  .blob-1 {
	width: 500rpx; height: 500rpx;
	background: var(--accent-color);
	top: -100rpx; right: -100rpx;
  }
  .blob-2 {
	width: 400rpx; height: 400rpx;
	background: #3949ab;
	bottom: 100rpx; left: -100rpx;
	animation-delay: -5s;
  }
  
  @keyframes move {
	from { transform: translate(0, 0) scale(1); }
	to { transform: translate(100rpx, 200rpx) scale(1.2); }
  }
  
  .clock-section {
	position: relative;
	z-index: 10;
	padding-top: 25vh;
	display: flex;
	flex-direction: column;
	align-items: center;
  }
  
  .time-text {
	font-size: 140rpx;
	font-weight: 200;
	letter-spacing: -2rpx;
	color: #333;
  }
  
  .shichen-box {
	margin-top: 20rpx;
	width: 300rpx;
	text-align: center;
  }
  
  .shichen-label {
	font-size: 32rpx;
	color: #666;
	letter-spacing: 10rpx;
  }
  
  .bottom-card {
	position: absolute;
	bottom: 80rpx;
	left: 40rpx;
	right: 40rpx;
	height: 200rpx;
	background: rgba(255, 255, 255, 0.2);
	backdrop-filter: blur(20px); /* 毛玻璃 */
	border-radius: 40rpx;
	border: 1px solid rgba(255, 255, 255, 0.3);
	z-index: 100;
  }
  </style>