<template>
    <div class="firendRequest">
        <el-row>
            <el-col :span="24">
                <p class="title">新的好友</p>
            </el-col>
        </el-row>
        <el-row v-for=" (item, index) in datalist" :key="index">
            <el-col :span="2"></el-col>
            <!-- 对端添加自己 -->
            <el-col class="line" :span="20" v-show="getId() !== item.userId && item.recipientid == getId()">
                <div>
                    <el-avatar shape="square" :size="60" :src="'api/user/getFile?url='+item.Avatar" />
                    <div>
                        <span>{{ item.NickName }}</span>
                        <span class="content">{{ item.content }}</span>
                    </div>
                </div>
                <el-button color="#07c160" v-if="item.state == 0"
                    @click="accept(item.senderId, item.Id, item.mark)">同意</el-button>
                <el-button color="#07c160" v-else disabled>已同意</el-button>
            </el-col>
            <!-- 自己添加对端 -->
            <el-col class="line" :span="20" v-show="getId() !== item.userId && item.senderId == getId()">
                <div>
                    <el-avatar shape="square" :size="60" :src="'api/user/getFile?url='+ item.Avatar" />
                    <div>
                        <span>{{ item.NickName }}</span>
                        <span class="content">{{ item.content }}</span>
                    </div>
                </div>
                <el-button v-if="item.state == 1" color="gray" disabled>对方已同意</el-button>
                <el-button v-else color="gray" disabled>待对方同意</el-button>
            </el-col>
        </el-row>

        <el-dialog v-model="dialogVisible" width="400">
            <ul>
                <li> <span>备注名称：</span><input type="text" v-model="mark"></li>
            </ul>
            <template #footer>
                <div class="dialog-footer">
                    <el-button color="lightgray" @click="dialogVisible = false">取消</el-button>
                    <el-button color="#07c160" type="primary" @click="submit">
                        确定
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { getRequestUser, AddFriend } from "../ts/user";
import { onMounted, ref } from "vue";
import { useCounterStore } from "../stores/index";
import { now } from "../tools/time";
import Conversition from "../class/Conversition";
import { insertSession } from "../ts/historySession";
const { getId, friendList, getFriendList, socket, contentList, getUserInfo } = useCounterStore()
const datalist = ref<any[]>([])
const dialogVisible = ref(false)
const remoteId = ref(0)
const requestId = ref(0)
const mark = ref("")
const remote_mark = ref("")
onMounted(() => {
    getdatalist()
})
const getdatalist = async () => {
    const res = await getRequestUser(getId())
    datalist.value = res.data
}
const accept = async (senderId: number, reqId: number, remoteMark: string) => {
    dialogVisible.value = true
    remoteId.value = senderId
    requestId.value = reqId
    remote_mark.value = remoteMark
}
async function submit() {
    try {
        const res = await AddFriend(getId(), remoteId.value, requestId.value, mark.value, remote_mark.value)
        if (res.status) {
            // 重新获取数据
            await getdatalist()
            // 刷新好友列表
            friendList.splice(0, friendList.length)
            await getFriendList()
            // socket 通知
            socket.emit("addFriend", { userId: getId(), friendId: remoteId.value, mark: mark.value })
            // 插入会话
            await insertSession((friendList.filter(item => item.Id == remoteId.value))[0])
            // 告诉对端已经同意好友申请
            const conversition = new Conversition(getId(), remoteId.value, JSON.stringify({data:`<p>oi,我已经同意你的好友申请。</p>`}), '0', '0', String(Date.now()), now(), '', '', '', '', '0', getUserInfo().Avatar, '0', '0')
            contentList.push(conversition)
            // 执行发送消息
            let data = {
                Conversition: conversition,
                ReciverId: remoteId.value,
                Sender: getUserInfo(),
            };
            if (socket != null) socket.emit("sendMsg", data);
            dialogVisible.value = false
        } else console.log(res.data);
    } catch (error) {
        console.log(error);
    }
}
</script>

<style scoped>
.title {
    text-align: start;
    font-size: x-large;
    padding-left: 20px;
}

.firendRequest {
    width: 100%;
    height: 100%;
    background-color: #eeeeeeaa;
    backdrop-filter: blur(4px);
}

.el-row:first-child {
    border-bottom: solid 1px lightgray;
    padding: 10px 0;
}

.line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
    padding: 10px 0;
    border-bottom: solid 1px lightgray;
}

.line>div {
    display: flex;
    align-items: start;
    height: 100%;

}

.line>div>div {
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
    padding-left: 10px;
}

.content {
    font-size: 14px;
    color: gray;
}

ul {
    list-style-type: none;
}

input {
    color: gray;
}
</style>