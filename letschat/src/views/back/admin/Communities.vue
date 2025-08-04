<template>
    <div id="user">
        <el-table :data="tableData" stripe style="width: 100%">
            <el-table-column prop="Id" label="id" />
            <el-table-column prop="Name" label="姓名"  />
            <el-table-column prop="NickName" label="昵称"  />
            <el-table-column fixed="right" label="操作" min-width="120">
                <template #default="scope">
                    <el-button link @click="() => { dialogTableVisible = true; row = scope.row }" type="primary"
                        size="small">
                        查看详情
                    </el-button>

                    <el-button link type="primary" size="small" @click="deleteCommunity(scope.row.Id)"> 删除 </el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination background layout="prev, pager, next" :total="1" />

    </div>
    <el-dialog v-model="dialogTableVisible" title="详细信息" width="600" >
        <ul>
            <li>
             <span class="margin-right-1">头像</span>   <el-avatar shape="square" :size="50" :src="'api/user/getFile?url=' + row.Avatar" />
            </li>
            <li>
                <span class="margin-right-1">姓名</span>    <span class="margin-left-1">{{ row.Name }}</span>
            </li>
            <li>
                <span class="margin-right-1">昵称</span>    <span class="margin-left-1">{{ row.NickName }}</span>
            </li>
            <li>
                <span class="margin-right-1">内容</span>   <div v-html="row.Content" style="border:  dotted 2px #409eff; padding: 5px;"></div>
            </li>
        </ul>
    </el-dialog>
</template>

<script setup lang="ts">
import { GetCommunityList ,doDeleteCommunity} from "../../../ts/community";
import { ref, onMounted } from "vue";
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
        const results = await GetCommunityList(index.value, limit.value, 'any')
        if (results.status) {
            tableData.value = results.data
        }
    } catch (error) {
        console.log(error);
    }
}

async function deleteCommunity(id: string) {
    const res = confirm('确定要删除该帖子？')
    if (res) {
        const results = await doDeleteCommunity(id)
        if (results.status) {
            window.location.reload()
        }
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
ul{
    list-style-type: none;

}
li{
    display: flex;
    align-items: center;

}
</style>