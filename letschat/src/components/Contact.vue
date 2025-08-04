<template>
    <div id="contact">
        <div class="box">
            <el-scrollbar class="left">
                <div v-if="!add">
                    <div class="box1 inp">
                        <el-input placeholder="搜索联系人" clearable v-model="keyword1" :prefix-icon="Search" title="搜索联系人" />
                        <div class="add">
                            <img src="/images/ico/add_ico.png" @click="add = !add" height="25" title="添加好友">
                        </div>
                    </div>
                    <ul>
                        <li @click="friend = true" title="新的朋友"> <el-avatar shape="square" :size="45" src="/images/ico/添加好友.png" />
                            <span class="margin-left-1">新的朋友</span>
                        </li>
                        <template v-for="(item, index) in searchList" :key="item.Id">
                            <Menu style="width: 220px; height: 50px;" :datalist="data" :id="item.Id" :item="item">
                                <li ref="lis" @click="hanleClick($event, index)" :title="item.mark == '' ? item.NickName : item.mark">
                                    <el-avatar shape="square" :size="45" :src="'api/user/getFile?url=' + item.Avatar" />
                                    <span class="margin-left-1">{{ item.mark == "" ? item.NickName : item.mark }}</span>
                                </li>
                            </Menu>
                        </template>
                    </ul>
                </div>
                <div v-else>
                    <div class="box1 inp">
                        <el-input placeholder="邮箱地址" type="email" clearable v-model="keyword2" :prefix-icon="Search" />
                        <div class="quit" @click="add = !add">取消</div>
                    </div>
                    <ul>
                        <li v-show="keyword2 != ''" @click="doSearch">
                            <div class="primary-color search-btn"><el-image src="/images/ico/search.png" /></div>
                            搜索：
                            <el-text style="width: 100px;" truncated>
                                <span class="primary-color-text"> {{ keyword2 }}</span>
                            </el-text>
                        </li>
                    </ul>
                </div>
            </el-scrollbar>
            <div class="right">
                <template v-if="!friend">
                    <Detail v-if="searchList[currentIndex]" :data="searchList[currentIndex]" />
                    <div v-else class="empty">
                        <el-image style="width: 100px; height: 100px" src="../../public/images/ico/LOGO.png"
                            fit="cover" />

                    </div>
                </template>
                <template v-else>
                    <FriendRequest />
                </template>

            </div>
        </div>

        <!-- 弹出框 -->
        <el-dialog v-model="centerDialogVisible" width="500" center>
            <span>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        <el-avatar shape="square" :size="100" :src="'api/user/getFile?url=' + result[0].Avatar" />
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        昵称：{{ result[0].NickName }}
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        个性签名：{{ result[0].PersonalitySign }}
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        邮箱：{{ result[0].Email }}
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        地址：{{ result[0].Region }}
                    </el-col>
                </el-row>
                <el-divider />
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        发送添加朋友申请
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        <input v-model="formdata.content" type="text">
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        备注名
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8"></el-col>
                    <el-col :span="12">
                        <input v-model="formdata.mark" type="text">
                    </el-col>
                </el-row>
            </span>
            <template #footer>
                <div class="dialog-footer">
                    <el-button color="#E0E0E0" @click="centerDialogVisible = false">取消</el-button>
                    <el-button color="#07c160" @click="doRequestUser(result[0].Id)">
                        发送好友申请
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import Menu from "./Menu.vue";
import FriendRequest from "./FriendRequest.vue";
import { ElNotification, ElMessage } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import Detail from './Detail.vue'
import { computed, defineComponent, reactive, ref } from 'vue';
import { useCounterStore } from "../stores/index";
import { searchUser, requestUser, doDeleteUser } from "../ts/user";
import { insertSession } from "../ts/historySession";
const lis = ref(null)
const { friendList, getUserInfo, getId } = useCounterStore()
const currentIndex = ref(0)
const centerDialogVisible = ref(false)
const formdata = reactive({
    content: '我是' + getUserInfo().NickName,
    mark: ''
})
const friend = ref(false)
// 搜索好友
const keyword1 = ref('')
// 搜索用户
const keyword2 = ref('')
// 搜索结果
const result = ref<any | null>(null)
const add = ref(false)
defineComponent({
    name: 'contact'
})
function hanleClick(e: MouseEvent, index: number) {
    friend.value = false;
    ((lis.value as unknown) as HTMLElement[])?.forEach(ele => { ele.classList.remove('active') });
    (e.currentTarget as HTMLElement).classList.add('active')
    currentIndex.value = index
}
const searchList = computed(() => {
    return friendList.filter(item => item.NickName.includes(keyword1.value))
})
const doSearch = async () => {
    try {
        const data = await searchUser(keyword2.value)
        if (data.data.length) {
            centerDialogVisible.value = true
            result.value = data.data
        } else {
            ElNotification({
                title: '通知',
                message: '暂无该用户',
                type: 'info',
                duration: 1000
            })
        }
    } catch (error) {
        console.log(error);
    }
}

const data = reactive([

    {
        name: '发消息', method: (e: Event, item: any) => {
            e.preventDefault()
            insertSession(item)
        }
    },
    {
        name: '视频通话', method: (e: Event, item: any) => {
            e.preventDefault()
            console.log('置顶 remote_id= ' + item)
        }
    },
    {
        name: '语音通话', method: (e: Event, item: any) => {
            e.preventDefault()
            console.log('置顶 remote_id= ' + item)
        }
    },
    {
        name: '删除', method: async (e: Event, item: any) => {
            e.preventDefault()
            const { Id } = item
            try {
                const res = await doDeleteUser(getId(), Id)
                if (res.status) {
                    ElMessage.success('删除成功')
                    window.location.reload()
                } else ElMessage.error('删除失败')
            } catch (error) {
                console.log(error);
            }
        }
    }

])

async function doRequestUser(remoteId: number) {
    try {
        const data = await requestUser(getId(), remoteId, formdata.content, formdata.mark)
        console.log(data.data);
        centerDialogVisible.value = false
    } catch (error) { console.log(error); }
}

</script>

<style scoped>
#contact {
    width: 100%;
    height: 100%;
}

.box {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
}

.box1 {
    width: 100%;
    display: flex;
}

.quit {
    font-size: 13px;
    width: 40px;
    line-height: 32px;
    text-align: center;
}

.empty {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.quit:hover {
    color: #07c160;
}

.search-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 5px;
    padding: 5px;
    margin: 0 5px;
}

.box1>.el-input {
    flex: 1;
}

.box1>.add {
    width: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 4px;
    margin: 1px;
}
::v-deep .el-input {
    --el-input-focus-border-color: #07c160;
}
.box1>.add:hover {
    background-color: lightgray;
    transition: all 0.5s;
}

.left {
    width: 220px;
    height: 100%;
    background-color: #EEEEEE;
    /* background-color: rgba(211, 211, 211, 0.6); */
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow-x: hidden;
}

.right {
    flex: 1;
}

ul {
    list-style-type: none;
    width: 220px;
}

li {
    width: 96%;
    height: 50px;
    display: flex;
    align-items: center;
    overflow-x: hidden;
    padding: 0 2%;
}

li:hover {
    background-color: rgba(128, 128, 128, 0.5);
    backdrop-filter: blur(4px);

}

.inp {
    border-bottom: lightgray solid 1px;
    padding: 10px 0 5px 0;
}
</style>