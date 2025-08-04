<template>
    <div id="avatar">
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                <el-avatar shape="square" :size="100"
                    :src="'api/user/getFile?url='+Avatar" />
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                姓名：{{ Name }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                昵称：{{ NickName }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                个性签名：{{ PersonalitySign }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                邮箱：{{ Email }}
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8"></el-col>
            <el-col :span="12">
                地址：{{ Region }}
            </el-col>
        </el-row>
    </div>
</template>

<script setup lang="ts">
import { defineComponent } from 'vue';
defineComponent({
    name: 'avatar'
});
import { useCounterStore } from "../stores/index";
const {getUserInfo} = useCounterStore()
const {PersonalitySign,Avatar,Region,Name,NickName,Email} =getUserInfo()
</script>

<style scoped>
#avatar {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-color: #eeeeeeaa;
    backdrop-filter: blur(4px);
}
.el-row{
    margin: 5px;
}
</style>