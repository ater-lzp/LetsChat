<template>
    <div id="user">
        <el-table :data="tableData" stripe style="width: 100%">
            <el-table-column prop="Id" label="id" />
            <el-table-column prop="Name" label="姓名"  />
            <el-table-column prop="NickName" label="昵称"  />
            <el-table-column label="在线状态" >
                <template #default="scope">
                    <span>{{ scope.row.OnlineState == '0' ? '离线' : '在线' }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="Region" label="地区" />
            <el-table-column fixed="right" label="操作" min-width="120">
                <template #default="scope">
                    <el-button link @click="() => { dialogTableVisible = true; row = scope.row }" type="primary"
                        size="small">
                        查看详情
                    </el-button>

                    <el-button link type="primary" size="small" @click="forbidUser(scope.row.Id, scope.row.forbid)">{{
                        scope.row.forbid != '0' ?
                            '启用' : '禁用' }}</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination background layout="prev, pager, next" :total="1" />

    </div>
    <el-dialog v-model="dialogTableVisible" title="详细信息" width="400">
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                <el-avatar shape="square" :size="100" :src="'api/user/getFile?url=' + row.Avatar" />
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                姓名：{{ row.Name }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                昵称：{{ row.NickName }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                个性签名：{{ row.PersonalitySign }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                邮箱：{{ row.Email }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                地址：{{ row.Region }}
            </el-col>
        </el-row>
    </el-dialog>
</template>

<script setup lang="ts">
import { getUserList } from "../../../ts/user";
import { ref, onMounted } from "vue";
import { doForbidUser } from "../../../ts/user";
const tableData = ref<any[]>([])
const index = ref(1)
const limit = ref(20)
const row = ref<any | null>(null)
const dialogTableVisible = ref(false)
onMounted(async () => {
    getData()
})

const getData = async () => {
    try {
        const results = await getUserList(index.value, limit.value, 'any')
        if (results.status) {
            tableData.value = results.data
        }
    } catch (error) {
        console.log(error);
    }
}

async function forbidUser(id: string, forbid: string) {
    if (forbid == '1') {
        forbid = '0'
    } else if (forbid == '0') {
        const res = confirm('确定要禁用该用户？')
        if (res) {
            forbid = '1'
        } else return
    }
    const res = await doForbidUser(id, forbid)
    if (res.status) {
       window.location.reload()
    }
}
</script>

<style scoped>
#user {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
}

.el-table {
    flex: 1;
}
</style>