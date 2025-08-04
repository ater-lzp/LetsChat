<template>
    <div id="message">
        <div class="box">
            <el-scrollbar class="left">
                <ul>
                    <template v-for=" item in store.historyList " :key="item.Id">
                        <Menu style="width: 220px; height: 50px;" :datalist="data" :id="item.Id">
                            <li ref="lis" @click="handleClick($event, (item.FormId as number))" :title="item.mark == '' ? item.NickName : item.mark ">
                                <el-badge :value="unreadCount((item.FormId as number))"
                                    :hidden="unreadCount((item.FormId as number)) == 0" :max="99" :offset="[-5, 5]"
                                    class="item">
                                    <el-avatar shape="square" :size="45" :src="'api/user/getFile?url='+item.Avatar" />
                                </el-badge>
                                <div class="margin-left-1">
                                    <span class="name">{{ item.mark == '' ? item.NickName : item.mark }}</span>
                                    <el-text truncated v-html="JSON.parse(lastMessage((item.FormId as number)))?.data">
                                    </el-text>
                                </div>
                            </li>
                        </Menu>
                    </template>
                </ul>
            </el-scrollbar>
            <div class="right">
                <Chat :datalist="communicationObj[Options.currentRemoteId]" :remoteId="Options.currentRemoteId"
                    v-if="Options.currentRemoteId" />
                <div v-else class="empty">
                    <el-image style="width: 100px; height: 100px" src="../../public/images/ico/LOGO.png" fit="cover" />
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import Menu from "./Menu.vue";
import { ref, reactive, defineComponent, computed } from 'vue';
import Chat from "../components/Chat.vue";
import { useCounterStore } from "../stores";
const store = useCounterStore()
const { contentList, getId, Options, updateReadFlag } = store
const lis = ref<HTMLElement[] | null>(null)
defineComponent({
    name: 'message'
});
const handleClick = (e: MouseEvent, id: number) => {
    // 点击时，将未读消息标为已读
    read(id)
    if (lis.value) {
        (lis.value as HTMLElement[]).forEach(item => {
            if (item.classList.contains('active')) { item.classList.remove('active') }
        })
    }
    (e.currentTarget as HTMLElement)?.classList.add('active')
    Options.currentRemoteId = id
}
//获取对话列表
const communicationObj = computed(() => {
    const obj: any = {}
    function isEmpty(obj: any, remoteId: number) {
        if (!obj[remoteId] || !obj[remoteId].length)
            return true
        else
            return false
    }
    function join(sendId: number, reviseId: number, value: any) {
        const remoteId = getId() == sendId ? reviseId : sendId
        if (isEmpty(obj, remoteId)) {  //判断是否为空，为空则创建数组再添加
            obj[remoteId] = [value]
        } else {  //不为空，则添加数据
            obj[remoteId].push(value)
        }
    }
    contentList.forEach(item => {
        join(item.SendId, item.ReciverId, item)
    })
    return obj
})
// 获取每个对话列表的内容
const lastMessage = computed(() => (remoteId: number) => {
    let message = '{}'
    if (JSON.stringify(communicationObj.value) != '{}') {
        const content = communicationObj.value?.[remoteId]?.[communicationObj.value?.[remoteId]?.length - 1]
        if (content) {
            switch (content.Type) {
                case "0":
                    message = content.Content
                    break;
                case "1":
                    message = '{"data":"[图片]"}'
                    break;
                case "2":
                    message = '{"data":"[视频]"}'
                    break;
                case "3":
                    message = '{"data":"[文件]"}'
                    break;
                default:
                    break;
            }
        }

    }
    return message
})

// 将关于该id的用户消息标记为已读
function read(remote_id: number) {
    for (let index = 0; index < contentList.length; index++) {
        if (contentList[index].SendId == remote_id) {
            contentList[index].ReadFlag = "1"
        }
    }
    const query = {
        ReciverId: getId(),
        SendId: remote_id
    }
    updateReadFlag(query)
}

// 根据对端id获取未读未读消息数量
const unreadCount = computed(() => function (Id: number) {
    let count = 0
    contentList.forEach(item => {
        if (item.ReciverId == getId() && item.SendId == Id && item.ReadFlag == "0") {
            count++
        }
    })
    return count
})

const data = reactive([
    {
        name: '置顶', method: (e: Event, remote_id: number) => {
            e.preventDefault()
            console.log('置顶 remote_id= ' + remote_id)
        }
    },
    {
        name: '删除聊天', method: (e: Event, remote_id: number) => {
            e.preventDefault()
            console.log('删除聊天 remote_id= ' + remote_id)
        }
    },
    {
        name: '清空聊天记录', method: (e: Event, remote_id: number) => {
            e.preventDefault()
            console.log('删除聊天记录 remote_id= ' + remote_id)
        }
    }
])
</script>
<style scoped>
#message {
    width: 100%;
    height: 100%;
}

.box {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
}

.left {
    width: 220px;
    height: 100%;
    background-color: #EEEEEE;
    /* background-color: rgba(211, 211, 211, 1); */
    display: flex;
    flex-direction: column;
    align-items: center;
    /* backdrop-filter: blur(4px); */
}

.empty {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.right {
    flex: 1;
}

ul {
    list-style-type: none;
    width: 220px;
    height: 100%;
}

.empty {
    width: 100%;
    height: 100%;
}

li {
    width: 96%;
    padding: 0 2%;
    height: 50px;
    display: flex;
    align-items: center;
    position: relative;
}

li>div {
    display: flex;
    flex-direction: column;
}

li:hover {
    background-color: rgba(128, 128, 128, 0.5);
    backdrop-filter: blur(4px);
}

.el-input {
    margin: 0 5px;
}

.el-text {
    width: 150px;
    color: gray;
    font-size: 14px;
    max-width: 160px;
    text-align: start;
}

.el-text ::v-deep p {
    height: 20px;
    display: flex;
    justify-content: start;
    align-items: center;
}

.el-text ::v-deep .emo-image {
    width: 20px;
    height: 20px;
}

.name {
    font-size: 16px;
    color: black;
}

.item ::v-deep .el-badge__content {
    border: none;
}

.tip {
    display: block;
    position: absolute;
    text-decoration: none;
    color: black;
    font-size: 12px;
    background-color: white;
    width: 50px;
    padding: 0 5px;
}

.tip li {
    height: 30px;
}
</style>