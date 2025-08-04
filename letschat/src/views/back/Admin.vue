<template>
    <div id="admin">
        <div class="left">
            <el-switch v-model="isOpen" active-text="展开" inactive-text="收起" inline-prompt class="margin-left-2" />
            <el-menu default-active="/admin/home" router class="el-menu-vertical-demo" :collapse="!isOpen" @open="handleOpen"
                @close="handleClose">
                <el-menu-item index="/admin/home">
                    <el-icon>
                        <HomeFilled />
                    </el-icon>
                    <template #title>首页</template>
                </el-menu-item>
                <el-menu-item index="/admin/users">
                    <el-icon>
                        <UserFilled />
                    </el-icon>
                    <template #title>用户管理</template>
                </el-menu-item>
                <el-menu-item index="/admin/communities">
                    <el-icon>
                        <ChromeFilled />
                    </el-icon>
                    <template #title>动态管理</template>
                </el-menu-item>
            </el-menu>
        </div>
        <div class="right">
    <RouterView/>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const isOpen = ref(true)
const handleOpen = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}
</script>

<style>
#admin{
    width: 100%;
    height: 100%;
    display: flex;
}
.left{
    border-right:solid 1px #ccc ;
}
.right{
    flex: 1;
}
.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 150px;
}
.el-menu{
    border: none;
}
</style>