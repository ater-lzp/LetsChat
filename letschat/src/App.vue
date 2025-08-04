<template>
  <div id="app">
    <audio ref="audio_dom" :src="impart.url"></audio>
    <RouterView />
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from "vue-router";
import { isLogin } from "./ts/use_verify";
import { useCounterStore } from './stores/index'
const audio_dom = ref(null)
const store = useCounterStore()
const { getSessionList, getInfo, getHistoryContent, initSocket, getFriendList, impart ,getCommunityList} = store
const router = useRouter()

onMounted(async () => {
  // 是否已登录
  if (await isLogin()) {  // 已登录
    impart.audio = audio_dom.value
    // 获取用户信息
    await getInfo()
    // 获取历史会话
    await getSessionList()
    //获取历史消息
    await getHistoryContent()
    //获取好友列表
   await getFriendList()
  //  获取社区列表
  await getCommunityList()
    // 初始化socket.io
    initSocket()
    // 已登录跳转到首页
    router.push('/home')
  } 
})
</script>
<style>
* {
  margin: 0;
  padding: 0;
}

#app {
  height: 100vh;
  width: 100vw;
  font-family: Arial, Helvetica, sans-serif;
}

#audio {
  display: none;
}
</style>
