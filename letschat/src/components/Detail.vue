<template>
    <div id="detail">
        <div class="box">
            <el-row>
                <el-col :span="4">
                    <el-avatar :size="60" :src="'api/user/getFile?url=' + data?.Avatar" shape="square">
                        <img src="https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png" />
                    </el-avatar>
                </el-col>
                <el-col :span="20">
                    <ul>
                        <li>{{ data?.NickName }}</li>
                        <li>账户：{{ data?.Email }}</li>
                        <li>地区：{{ data?.Region }}</li>
                    </ul>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="4"> 个性签名 </el-col>
                <el-col :span="20">{{ data?.PersonalitySign }} </el-col>
            </el-row>
            <el-row>
                <el-col :span="4"> 备注 </el-col>
                <el-col :span="20"> <el-input input class="beizhu" @blur="updateMark" v-model="(data as user).mark"
                        placeholder="点击添加备注"></el-input>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="4"> </el-col>
                <el-col :span="20">
                    <div class="footer">
                        <div @click="insertSession(data)"><el-icon>
                                <ChatDotRound />
                            </el-icon> <span>发消息</span> </div>
                        <div><el-icon>
                                <Phone />
                            </el-icon> <span>语音通话</span></div>
                        <div><el-icon>
                                <VideoCamera />
                            </el-icon> <span>视频通话</span></div>
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script setup lang="ts">
import { defineProps, ref } from "vue";
import { insertSession,addHistorySession } from "../ts/historySession";
import type { user } from "../ts/type";
import { useCounterStore } from "../stores/index";
const { getId, Options, historyList } = useCounterStore()
const props = defineProps({
    data: {
        type: Object,
        defualt: {}
    }
})
let temp = (props.data as user).mark

function updateMark() {
    if (temp == (props.data as user).mark)
        return
    // 保存修改

    // 修改成功-缓存
    temp = (props.data as user).mark
}

// async function insertSession(session: any) {
//     try {
//         const { Id: formId, Name, NickName, PersonalitySign, Mobile, Region, Avatar, Email } = session
//         const data = await addHistorySession({
//             formId,
//             name: Name,
//             nickName: NickName,
//             personalitySign: PersonalitySign,
//             mobile: Mobile,
//             region: Region,
//             avatar: Avatar,
//             email: Email,
//             byId: getId()
//         })
//         if (data.status) {
//             // 插入联系人列表
//             if (findIndex(data.data) == -1)
//                 historyList.push(data.data)
//             // 切换至消息页
//             Options.message_dom?.click()
//             // 显示消息
//             Options.currentRemoteId = data.data.FormId
//         } else console.log(data.data);
//     } catch (error) {
//         console.log(error);
//     }
// }
// // 查找
// function findIndex(data: any) {
//     let index = -1
//     historyList.forEach((item: any, i: number) => {
//         if (item.Id === data.Id)
//             index = i
//     });
//     return index
// }
</script>

<style scoped>
#detail {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    background-color: #eeeeeeaa;
    backdrop-filter: blur(4px);
}

.box {
    width: 400px;
    height: 300px;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
}

.el-row {
    border-bottom: 1px dashed #ccc;
    padding-bottom: 2px;
}

ul {
    list-style: none;
    font-size: 14px;
    color: gray;
}

ul>li:first-child {
    color: #000;
    font-size: 16px;
}

.beizhu * {
    border: none;
    color: gray;
    background-color: #ffffff00;
}

.footer {
    width: 300px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
}

.footer>div {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.footer>div:hover {
    color: #388e3c;
}

::v-deep .el-input {
    --el-input-focus-border-color: #07c160;
}
</style>