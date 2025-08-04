<template>
    <div class="logout">
        <div class="box">
            <el-avatar :size="100" :src="'api/user/getFile?url=' + getUserInfo().Avatar" shape="square" />
            <span>{{ getUserInfo().NickName }}</span>
            <el-button color="#07c160" @click="LogOut">退出登录</el-button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useCounterStore } from "../../stores/index";
const { getUserInfo, LogOut } = useCounterStore()

</script>

<style scoped>
.logout {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.box {
    height: 200px;
    width: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
}
</style>