<template>
    <div class="setting">

        <el-tabs v-model="activeName" type="border-card" class="demo-tabs" @tab-click="handleClick">
            <el-tab-pane label="个人信息" name="userInfo">
                <UserInfo />
            </el-tab-pane>
            <el-tab-pane label="通知" name="second">
                <Notice />
            </el-tab-pane>
            <!-- <el-tab-pane label="修改密码" name="third">Role</el-tab-pane> -->
            <el-tab-pane label="登出" name="fourth">
                <logOut/>
            </el-tab-pane>
        </el-tabs>

    </div>
</template>

<script setup lang="ts">
import UserInfo from "./settingChild/UserInfo.vue";
import Notice from "./settingChild/Notice.vue";
import logOut from "./settingChild/LogOut.vue";
import type { TabsPaneContext } from 'element-plus'
import { defineComponent, ref } from 'vue';

defineComponent({
    name: 'setting'
});
const activeName = ref('userInfo')
const handleClick = (tab: TabsPaneContext, event: Event) => {
    console.log(tab, event)
}


</script>

<style scoped>
.setting {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.demo-tabs {
    width: 600px;
    height: 550px;
}

.el-row {
    margin: 5px;
}

.title {
    display: flex;
    align-items: center;
    justify-content: end;
    padding-right: 5px;
}

/* upload */

.avatar-uploader .avatar {
    width: 80px;
    height: 80px;
    display: block;
}
::v-deep .el-tab-pane{
    width: 100%;
    height: 100%;
}

::v-deep .el-tabs--border-card>.el-tabs__header .el-tabs__item:not(.is-disabled):hover{
   color: #07c160;
}

::v-deep .el-tabs--border-card>.el-tabs__header .el-tabs__item.is-active {
    color: #07c160 ;
}
</style>
