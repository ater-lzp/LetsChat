<template>
    <div id="chat">
        <div class="nav"> <span>{{ getFriend(remoteId).mark == "" ? getFriend(remoteId).NickName :
            getFriend(remoteId).mark
                }}</span> </div>
        <el-scrollbar ref="scroll" class="top">

            <div ref="scrollContent">
                <el-row v-for="(item, index) in (datalist as any[]) " :key="index">
                    <template v-if="item.SendId == getId()">
                        <el-col :span="2"></el-col>
                        <el-col :span="22">
                            <div class="right">
                                <div class="content-box">
                                    <img src="../../public/images/ico/loading.gif" width="30" v-if="item.State == 0">
                                    <Menu :datalist="data" :id="item.Id">
                                        <!-- 文本消息 -->
                                        <div class="content" v-if="item.Type == 0"
                                            v-html="JSON.parse(item.Content).data">
                                        </div>
                                        <!-- 图片消息 -->
                                        <el-image class="margin-right-1"
                                            :preview-src-list="['api/user/getFile?url=' + JSON.parse(item.Content).data]"
                                            v-else-if="item.Type == 1"
                                            :src="'api/user/getFile?url=' + JSON.parse(item.Content).data" fit="cover"
                                            title="图片">
                                            <template #error>
                                                <div class="image-slot">
                                                    <el-icon title="加载失败">
                                                        <Picture />
                                                    </el-icon>
                                                </div>
                                            </template>
                                        </el-image>
                                        <!-- 视频消息 -->
                                        <video width="400" v-else-if="item.Type == 2"
                                            :src="'api/user/getFile?url=' + JSON.parse(item.Content).data"
                                            controls></video>
                                        <!-- 其他文件-直接下载 -->
                                        <a :href="'api/user/getFile?url=' + JSON.parse(item.Content).data" v-else
                                            download disabled
                                            :class="JSON.parse(item.Content).data == '' ? 'disabled' : ''" title="文件"
                                            class="margin-right-1">
                                            <img :src="JSON.parse(item.Content).data == '' ? JSON.parse(item.Content).cover : 'api/user/getFile?url=' + JSON.parse(item.Content).cover"
                                                width="400" alt="">
                                        </a>
                                    </Menu>
                                </div>
                                <div class="avatar">
                                    <el-avatar shape="square" :size="40"
                                        :src="'api/user/getFile?url=' + getUserInfo().Avatar" title="头像" />
                                </div>
                            </div>
                        </el-col>
                    </template>
                    <template v-else>
                        <el-col :span="22">
                            <div class="left">
                                <div class="avatar">
                                    <el-avatar shape="square" :size="40" :src="'api/user/getFile?url=' + item.Avatar"
                                        title="头像" />
                                </div>
                                <Menu :datalist="data" :id="item.Id">
                                    <!-- 文本消息 -->
                                    <div class="content margin-left-1" v-if="item.Type == 0"
                                        v-html="JSON.parse(item.Content).data">
                                    </div>
                                    <!-- 图片消息 -->
                                    <el-image class="margin-left-1"
                                        :preview-src-list="['api/user/getFile?url=' + JSON.parse(item.Content).data]"
                                        v-else-if="item.Type == 1"
                                        :src="'api/user/getFile?url=' + JSON.parse(item.Content).data" fit="cover"
                                        title="图片">
                                        <template #error>
                                            <div class="image-slot"><el-icon title="加载失败">
                                                    <Picture />
                                                </el-icon>
                                            </div>
                                        </template>
                                    </el-image>
                                    <!-- 视频消息 -->
                                    <video width="400" v-else-if="item.Type == 2"
                                        :src="'api/user/getFile?url=' + JSON.parse(item.Content).data" controls></video>
                                    <!-- 其他文件-直接下载 -->
                                    <a :href="'api/user/getFile?url=' + JSON.parse(item.Content).data" v-else download
                                        title="文件" class="margin-left-1">
                                        <img :src="'api/user/getFile?url=' + JSON.parse(item.Content).cover" width="400"
                                            alt="">
                                    </a>
                                </Menu>
                            </div>
                        </el-col>
                        <el-col :span="2"></el-col>
                    </template>
                </el-row>
                <!-- 模态框-通话 -->
                <el-dialog v-model="Options.dialogTableVisible" :destroy-on-close="true">
                    <!-- 接听 -->
                    <div v-if="Options.ctl === 1" class="box">
                        <div class="view">
                            <div class="title">
                                <!-- 头像  -->
                                <el-avatar :size="100" shape="square"
                                    :src="'api/user/getFile?url=' + getFriend(remoteId).Avatar" />
                                <!-- 昵称 -->
                                <span class="margin-top-2"><b> {{ getFriend(remoteId)?.mark == '' ?
                                    getFriend(remoteId)?.NickName :
                                    getFriend(remoteId)?.mark }}</b></span>
                            </div>
                        </div>
                        <div class="footer">
                            <el-button @click="reject">拒绝</el-button>
                            <el-button color="#07c160" @click="acceptCall">接听</el-button>
                        </div>
                    </div>
                    <div v-else class="box">
                        <div class="view">
                            <div class="title" v-show="Options.callType == 0 || !Options.isConnected">
                                <!-- 头像  -->
                                <el-avatar :size="100" shape="square"
                                    :src="'api/user/getFile?url=' + getFriend(remoteId).Avatar" />
                                <!-- 昵称 -->
                                <span class="margin-top-2"><b> {{ getFriend(remoteId)?.mark == '' ?
                                    getFriend(remoteId)?.NickName : getFriend(remoteId)?.mark
                                        }}</b></span>
                                <span>{{ Options.isConnected ? '已接通' : '呼叫中...' }}</span>
                            </div>
                            <Call :id="getId()" :remoteId="remoteId" :roomId="Options.roomId"
                                :type="Options.callType" />
                        </div>
                        <div class="footer">
                            <el-button color="#07c160" @click="reject">挂断</el-button>
                        </div>
                    </div>
                </el-dialog>
            </div>
        </el-scrollbar>
        <div class="bottom">
            <!-- 富文本编辑器位置  -->
            <Edit :SendMessage="sendMessage" :remoteId="remoteId" :callVideo="callVideo" :callAudio="callAudio" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, defineProps, onMounted } from 'vue'
import Menu from "./Menu.vue";
import { useCounterStore } from "../stores/index";
import Conversition from "../class/Conversition";
import { now } from "../tools/time";
import Edit from "./Edit.vue";
import Call from "../components/Call.vue";
const scroll = ref<any>(null)
const scrollContent = ref<HTMLElement | null>(null)
const resizeObserver = ref<any>(null)
const store = useCounterStore();
const callType = ref(0)//通话类型 0：音频，1：视频
const props = defineProps({
    datalist: {
        type: Array,
        default: []
    },
    remoteId: {
        type: Number,
        default: 0
    }
})
const { getId, getUserInfo, doSendMessage, contentList, getFriend, socket, Options, toPlayAudio,stop } = store;

onMounted(() => {
    if (scrollContent.value) {
        watchDom(scrollContent.value)
    }
})

function acceptCall() {
    Options.isConnected = true;
    Options.ctl = 0;
    Options.isCall = false;
    stop()
    socket.emit("accept", { id: getId(), remoteId: props.remoteId, roomId: Options.roomId })
}
function reject() {
    Options.dialogTableVisible = false;
    Options.isConnected = false;
    // 通知对端拒接或者挂断
    stop()
    socket.emit("reject", { id: getId(), remoteId: props.remoteId, roomId: Options.roomId })
}

// 视频
function callVideo() {
    Options.roomId = Math.random().toString(36).substr(2)
    Options.dialogTableVisible = true
    Options.callType = 1
    Options.ctl = 0
    toPlayAudio('/audio/拨号等待中.mp3', true)
    // 通知对端来电
    socket.emit("call", { id: getId(), remoteId: props.remoteId, roomId: Options.roomId, callType: 1 })
}
// 音频
function callAudio() {
    Options.roomId = Math.random().toString(36).substr(2)
    Options.dialogTableVisible = true
    Options.callType = 0
    Options.ctl = 0
    toPlayAudio('/audio/拨号等待中.mp3', true)
    // 通知对端来电
    socket.emit("call", { id: getId(), remoteId: props.remoteId, roomId: Options.roomId, callType: 0 })
}

function watchDom(dom: HTMLElement) {
    resizeObserver.value = new ResizeObserver((entries) => {
        const dom = document.querySelector('.top') as HTMLElement
        if (!dom) return
        for (let entry of entries) {
            const height = Math.round(entry.contentRect.height) - dom.offsetHeight
            scroll.value?.setScrollTop(height > 0 ? height : 0)
        }
    })
    resizeObserver.value.observe(dom)
}
const handleDelete = (e: any, id: number) => {
    console.log(`删除id为${id}的行`);
}
const handleCopy = (e: MouseEvent) => {
    console.log('复制文本');
}
const handleHide = (e: MouseEvent, id: number) => {
    console.log("删除当前用户的消息");
}
const sendMessage = (content: any) => {
    if (content == "") {
        return
    }
    const conversition = new Conversition(getId(), props.remoteId, JSON.stringify({ data: `<p>${content}</p>` }), '0', '0', String(Date.now()), now(), '', '', '', '', '0', getUserInfo().Avatar, '0', '0')
    contentList.push(conversition)
    // 执行发送消息
    let data = {
        Conversition: conversition,
        ReciverId: props.remoteId,
        Sender: getUserInfo(),
    };
    doSendMessage(data)
}

const data = reactive([
    {
        name: "删除", method: handleHide
    },
    {
        name: "复制", method: handleCopy
    },
    {
        name: "撤回", method: handleDelete
    }
])

</script>

<style scoped>
#chat {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.title {
    display: flex;
    align-items: center;
    margin-bottom: 5px;
    justify-content: center;
    flex-direction: column;
}

.nav {
    width: 100%;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: start;
    border-bottom: solid 1px #ccc;
    background-color: #eeeeeeaa;
    backdrop-filter: blur(4px);
    font-size: 20px;
    padding-left: 10px;
}

.content-box {
    display: flex;
    align-items: center;
}

.top {
    flex: 1;
}

.bottom {
    width: 98%;
    height: 250px;
    position: relative;
    overflow: hidden;
    border-top: 1px solid #ccc;
    padding: 0 1%;
    background-color: #eeeeeeaa;
    backdrop-filter: blur(4px);

}

.right {
    display: flex;
    justify-content: end;
    align-items: start;
    padding: 0 10px;
}

.right .content {
    background-color: #07c160;
    margin: 0 5px;
    border-radius: 3px;
    padding: 5px;
    box-shadow: 0 0 2px 1px lightgray;

}

.left .content {
    background-color: white;
    margin: 0 5px;
    border-radius: 3px;
    padding: 5px;
    box-shadow: 0 0 2px 1px lightgray;

}

.left {
    display: flex;
    justify-content: start;
    align-items: start;
    padding: 0 10px;
}

.content {
    line-height: 20px;
}

.content ::v-deep p {
    line-height: 20px;
    max-width: 500px;
}

.content ::v-deep .emo-image {
    width: 20px;
    height: 20px;
    vertical-align: middle;
}

.el-image ::v-deep img {
    max-width: 300px;
    max-height: 500px;
}

.el-row {
    margin: 5px 0;
}

.btn:hover {
    background-color: rgba(211, 211, 211, 0.9);
    transition: all 0.5s;
    box-shadow: 0 0 2px 2px rgba(211, 211, 211, 0.8);
}

::v-deep .image-slot {
    font-size: xx-large;
}

.disabled {
    pointer-events: none;
}

.box {
    width: 100%;
    height: 100%;
    position: relative;

}

.view {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
}

.footer {
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 999;
}

::v-deep .el-overlay-dialog {
    display: flex;
    justify-content: center;
    align-items: center;
}

::v-deep .el-dialog,
::v-deep .el-dialog__body {
    width: 100vw !important;
    height: 100vh !important;
    margin: 0;
    padding: 0;
}

::v-deep .el-dialog__header {
    display: none;
}

.box:last-child>.view {
    position: relative;
}

.box:last-child>.view>.title {
    position: absolute;
    z-index: 999;

}
::v-deep .el-button:hover {
    background-color: #07c16119;
    border-color: #07c160;
    color: #07c160;
    outline: none;
}
</style>