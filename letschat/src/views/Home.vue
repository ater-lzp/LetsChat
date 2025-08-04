<template>
    <div id="home">
        <div class="box">
            <div class="fixed" v-show="Options.isCall">
                <span class="name">{{ Options.remoteInfo?.mark == '' ? Options.remoteInfo?.NickName :
                    Options.remoteInfo?.mark
                    }}</span>
                <div class="call" @click="showPage">
                    <span class="letschat letschat-tel" v-if="Options.callType == 0"></span>
                    <span class="letschat letschat-shipintonghua" v-else></span>
                </div>
            </div>
            <div class="left">
                <el-avatar shape="square" :size="60" :src="'api/user/getFile?url=' + getUserInfo().Avatar"
                    @click="handleTab('avatar')"  title="个人信息"/>
                <el-menu default-active="message" class="el-menu-vertical-demo" :collapse="true" text-color="#fff"
                    background-color="#263238" active-text-color="#07c160" @select="handleTab">
                    <el-menu-item index="message">
                        <el-badge :is-dot="!!unreadTotal" :offset="[5, 10]" class="item">
                            <span class="letschat letschat-xiaoxi" title="消息"></span>
                        </el-badge>
                    </el-menu-item>
                    <el-menu-item index="contact">
                       <div> <span class="letschat letschat-caidantubiao-tongxunlu-xuanzhong" title="联系人"> </span></div>
                    </el-menu-item>
                    <el-menu-item index="community">
                        <el-badge :is-dot="!Options.isRead" :offset="[5, 10]" class="item">
                            <span class=" letschat letschat-pengyouquan" title="朋友圈"></span>
                        </el-badge>
                    </el-menu-item>
                    <el-menu-item index="setting" class="setting">
                        <div><span class=" letschat letschat-shezhi" title="设置"></span> </div>
                    </el-menu-item>
                </el-menu>
            </div>
            <div class="right">
                <KeepAlive>
                    <component :is="Options.active_tab" class="v1" />
                </KeepAlive>
                <ShowLOGO class="v2" />
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { shallowRef, computed } from 'vue'
import ShowLOGO from "../components/ShowLOGO.vue";
import message from '../components/Message.vue'
import contact from '../components/Contact.vue'
import avatar from '../components/Avatar.vue'
import setting from '../components/Setting.vue'
import Community from '../components/community/Community.vue'
import { useCounterStore } from "../stores/index";
import { insertSession } from "../ts/historySession";
const { getUserInfo, Options, contentList, getId } = useCounterStore()
Options.active_tab = shallowRef(message)
const handleTab = (e: any) => {
    Options.message_dom = document.querySelector(".el-menu li:first-child")
    switch (e) {
        case "message":
            Options.active_tab = message
            break;
        case "contact":
            Options.active_tab = contact
            break;
        case "avatar":
            Options.active_tab = avatar
            break
        case "setting":
            Options.active_tab = setting
            break;
        case "community":
            Options.active_tab = Community
            Options.isRead = true
            break;
    }
}

// 跳转通话页面
function showPage() {
    console.log("跳转通话页面");
    insertSession(Options.remoteInfo)
    Options.dialogTableVisible = true
    Options.isCall = false
}

const unreadTotal = computed(() => {
    let total = 0
    contentList.forEach(item => {
        if (item.ReadFlag == "0" && item.ReciverId == getId()) {
            total++
        }
    })
    return total
})

</script>

<style scoped>
#home {
    width: 100%;
    height: 100%;
}

.letschat {
    font-size: x-large;
}

.fixed {
    position: fixed;
    right: 100px;
    top: 100px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 99999;
    border-radius: 25px;
    box-shadow: 0 0 1px 1px #07c160;
    background-color: white;
}

.name {
    margin: 0 10px;
}

.call {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    background-color: #07c160;
    border-radius: 50%;
}

.box {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    overflow: hidden;
}

.left {
    width: 70px;
    align-items: center;
    height: 100%;
    background-color: #263238;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    color: white;
    font-size: 18px;
}

.right {
    flex: 1;
    position: relative;
}

.v1 {
    position: absolute;
    left: 0;
    z-index: 2;

}

.v2 {
    position: absolute;
    left: 0;

    z-index: 1;
}

.el-avatar {
    margin: 20px 0;
}

.item ::v-deep .el-badge__content {
    border: none;
}

/* ul {
    list-style-type: none;
    margin-bottom: 200px;
}

ul>li {
    padding: 10px;
    text-align: center;
} */

.el-menu {
    flex: 1;
    border: none;
}

.letschat-caidantubiao-tongxunlu-xuanzhong {
    font-size: 24px;
}
</style>