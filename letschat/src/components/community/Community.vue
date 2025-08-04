<template>
    <div class="community">
        <el-scrollbar height="100vh">
            <div class="head">
                <div class="header">
                    <span class="btn" title="发布帖子">
                        <el-icon :size="20" @click="dialogVisible2 = true">
                            <Upload />
                        </el-icon>
                    </span>
                    <span class="btn" title="管理帖子">
                        <el-icon :size="20">
                            <Menu />
                        </el-icon></span>
                </div>
                <div class="footer">
                    <el-avatar :src="'api/user/getFile?url=' + getUserInfo().Avatar" :size="70" shape="square" />
                    <span>{{ getUserInfo().NickName }}</span>
                </div>
            </div>
            <ul class="body">
                <li class="item" v-for=" item in communityList" :key="item.id">
                    <div class="header">
                        <el-avatar :src="'api/user/getFile?url=' + item.Avatar" :size="50" shape="square" />
                        <span class="name">{{ item.mark == '' ? item.NickName : item.mark }}</span>
                    </div>
                    <div class="body" v-html="item.Content"></div>
                    <div class="footer">
                        <div class="top">
                            <div>
                                <span
                                    :class="`letschat ${false ? 'letschat-dianzanxuanzhong' : 'letschat-dianzan'}`" title="点赞"></span>
                            </div>
                            <div class="pinglun">
                                <span class="letschat letschat-pinglun"
                                    @click="editComment(item.Id, item.PublishId, item)" title="评论"></span>
                            </div>
                        </div>
                        <el-scrollbar class="bottom" v-if="item.CommentList.length">
                            <ol>
                                <li v-for=" comment in item.CommentList" :key="comment.Id"><span>{{
                                    getFriend(comment.SendId) ? getFriend(comment.SendId).mark == '' ?
                                        comment.NickName : getFriend(comment.SendId).mark :comment.NickName
                                        }}</span>: <span>{{ comment.Content }}</span></li>
                            </ol>
                        </el-scrollbar>
                    </div>
                </li>
            </ul>
        </el-scrollbar>
        <el-dialog v-model="dialogVisible" title="评论" width="400" destroy-on-close>
            <div class="content">
                <EmojiPicker :native="true" v-show="isOpen" @select="onSelectEmoji" />
                <span class="letschat letschat-daxiao" @click="isOpen = true"></span>
                <el-input type="textarea" v-model="content"></el-input>
            </div>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="dialogVisible = false">取消</el-button>
                    <el-button color="#07c160" @click="sendComment">
                        发送
                    </el-button>
                </div>
            </template>
        </el-dialog>
        <el-dialog v-model="dialogVisible2" title="发布帖子" width="800" destroy-on-close>
            <div class="content">
                <PublishCommunity @publishCommunity="e => HTML = e" />
            </div>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="dialogVisible2 = false">取消</el-button>
                    <el-button color="#07c160" @click="sendCommunity">
                        发送
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { useCounterStore } from "../../stores/index";
import { ref, defineComponent } from "vue";
import EmojiPicker from 'vue3-emoji-picker'
import 'vue3-emoji-picker/css'
import PublishCommunity from "./PublishCommunity.vue";
import { ElMessage } from 'element-plus'
import { PublishComunity, InsertCommunityComment } from "../../ts/community";
import { now } from "../../tools/time";
defineComponent({
    name: 'community'
});
const currentCommunityId = ref(0)
const currentCommunity = ref<null | any>(null)
const publishId = ref(0)
const { getUserInfo, getId, communityList, getFriend, socket } = useCounterStore()
const isOpen = ref(false)
const dialogVisible = ref(false)
const dialogVisible2 = ref(false)
const content = ref('')
const HTML = ref('')
function onSelectEmoji(e: any) {
    content.value += e.i
    isOpen.value = false
} function editComment(id: number, id2: number, item: any) {
    dialogVisible.value = true;
    currentCommunityId.value = id;
    publishId.value = id2;
    currentCommunity.value = item
}

// 发布帖子
async function sendCommunity() {
    if (!HTML.value) {
        ElMessage.warning('请输入内容')
        return
    }
    const res = await PublishComunity(getId(), HTML.value, now())
    if (res.status) {
        ElMessage.success('发布成功')
        res.data.CommentList = []
        communityList.unshift(res.data)
        dialogVisible2.value = false
        // 通知对端发布帖子
        socket.emit('sendCommunity', { id: getId(), content: res.data })
    }
}

// 发送评论
async function sendComment() {
    try {
        const res = await InsertCommunityComment(currentCommunityId.value, getId(), publishId.value, getFriend(publishId.value).NickName, content.value)
        if (res?.status) {
            ElMessage.success('评论成功')
            const comment = {
                "CommunityId": currentCommunityId.value,
                "SendId": getId(),
                "Type": "0",
                "NickName": getUserInfo().NickName,
                "ReceiverId": publishId.value,
                "ReceiverName": getFriend(publishId.value).NickName,
                "Avatar": getUserInfo().Avatar,
                "Content": content.value,
                "CreateDateUtc": "2024-12-02T16:00:00.000Z",
                "Status": "0",
                "CommunityImg": null,
                "CommunityContent": null
            }
            currentCommunity.value.CommentList.push(comment)
            content.value = ''
            dialogVisible.value = false
            // 通知对端评论
            socket.emit('sendComment', { id: publishId.value, content: comment })
        }
    } catch (error) {
        console.log(error);
    }
}
</script>

<style scoped>
.community {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
}

::v-deep .el-scrollbar,
::v-deep .el-scrollbar__view,
::v-deep .el-scrollbar__wrap {
    width: 100%;
    /* height: 100%; */
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: start;
}

.el-scrollbar__view>.head {
    width: 800px;
    height: 400px;
    position: relative;
    background-image: linear-gradient(to left bottom, #07c160, #fff);
    border-right: 1px lightgray solid;
    border-left: 1px lightgray solid;

}

.el-scrollbar__view>.body {
    width: 800px;
    border-right: 1px lightgray solid;
    border-left: 1px lightgray solid;

}


::v-deep .el-button:hover {
    background-color: #07c16119;
    border-color: #07c160;
    color: #07c160;
    outline: none;
}

::v-deep .el-textarea__inner:focus {
    box-shadow: 0 0 0 1px #07c160;
    outline: none;
}

::v-deep .el-textarea__inner:hover {
    box-shadow: 0 0 0 1px #07c160;
    outline: none;
}

.head>.footer {
    width: 100px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: start;
    flex-direction: column;
    position: absolute;
    bottom: 10px;
    left: 20px;
}

.v3-emoji-picker {
    margin: 0;
    border-radius: 0;
    margin-bottom: 2px;
}

.header {
    text-align: end;
}

.header>.btn {
    margin-right: 20px;
}

.item {
    width: 780px;
    background-color: #ffffff;
    display: flex;
    flex-direction: column;
    padding: 10px;
    border-bottom: dashed 1px lightgray;
}

.item>.header {
    height: 50px;
    display: flex;
    align-items: start;
    justify-content: start;
    margin-bottom: 1px
}

.item>.header>.name {
    margin: 2px;
}

.item>.body {
    width: 100%;
}

.item>.footer {
    width: 100%;
}

.item>.footer>.top {
    width: 100%;
    display: flex;
    align-items: start;
    justify-content: space-between;
}

.item>.footer>.bottom {
    width: 100%;
    max-height: 150px;
    border: solid 1px lightgray;
    border-radius: 10px;
    padding: 5px 0;
}

.item>.footer>.bottom ol {
    width: 95%;
    list-style-type: none;
}

.item>.footer>.bottom ol>li:nth-child(odd) {
    background-color: white;
    width: 100%;
}

.item>.footer>.bottom ol>li:nth-child(even) {
    width: 100%;
    background-color: #07c16118;

}

@font-face {
    font-family: "letschat";
    /* Project id 4752680 */
    src: url('//at.alicdn.com/t/c/font_4752680_n3l9ck00r9.woff2?t=1733111313920') format('woff2'),
        url('//at.alicdn.com/t/c/font_4752680_n3l9ck00r9.woff?t=1733111313920') format('woff'),
        url('//at.alicdn.com/t/c/font_4752680_n3l9ck00r9.ttf?t=1733111313920') format('truetype');
}

.letschat {
    font-family: "letschat" !important;
    font-size: 16px;
    font-style: normal;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-size: larger;
}

.letschat-dianzanxuanzhong:before {
    content: "\e6c1";
    color: red;
}

.letschat-dianzan:before {
    content: "\e6ac";
}

.letschat-dianzan:hover {
    color: red;
}

.letschat-pinglun:before {
    content: "\e610";
}

.letschat-pinglun:hover {
    color: #07c160;
}

.el-icon:hover {
    color: #fff;
}
</style>