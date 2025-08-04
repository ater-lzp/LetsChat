<template>
    <div class="login">
        <div class="back">
            <div id="box"></div>
        </div>
        <div class="front">
            <div class="left">
                <img src="../../public//images/ico/LOGO.png" height="100px" alt="letschat" title="LOGO"></img>
            </div>
            <div class="right">
                <div class="box">
                    <router-link class="navigate" to="/signUp">注册</router-link>
                    <h1>登录</h1>
                    <el-form ref="ruleFormRef" style="max-width: 600px" :model="ruleForm" status-icon :rules="rules"
                        label-width="auto" class="demo-ruleForm">
                        <el-form-item label="账户" prop="email">
                            <el-input v-model="ruleForm.email" type="email" autocomplete="off" />
                        </el-form-item>
                        <el-form-item label="密码" prop="pass">
                            <el-input v-model="ruleForm.pass" type="password" autocomplete="off" />
                        </el-form-item>
                        <el-form-item>
                            <el-button color="#07c160" @click="submitForm(ruleFormRef)">
                                登录
                            </el-button>
                            <el-button @click="resetForm(ruleFormRef)">重置</el-button>
                        </el-form-item>
                    </el-form>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useRouter } from "vue-router";
const router = useRouter()
import { do_login } from "../ts/user";
import { useCounterStore } from "../stores/index";
const ruleFormRef = ref<FormInstance>()
const { setId, setUserInfo, getHistoryContent, getSessionList, initSocket, getFriendList, getCommunityList } = useCounterStore();
const validatePass = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入密码'))
    } else
        callback()
}
const validateEmail = (rule: any, value: any, callback: any) => {
    const reg = /^([a-zA-Z0-9_-]+@(163|qq|126|tom|gmail).(com|cn|org)|admin)$/
    if (value === '') {
        callback(new Error('请输入邮箱'))
    } else if (!reg.test(value)) {
        callback(new Error("邮箱格式有误"))
    } else {
        callback()
    }
}

const ruleForm = reactive({
    pass: '',
    email: '',
})

const rules = reactive<FormRules<typeof ruleForm>>({
    pass: [{ validator: validatePass, trigger: 'blur' }],
    email: [{ validator: validateEmail, trigger: 'blur' }],
})

const submitForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            const data = await do_login(ruleForm.email, ruleForm.pass)
            if ((data as any).status) {
                if (ruleForm.email === 'admin') {
                    // 进入管理员端
                    router.replace({ path: '/admin' });
                } else {
                    //    初始化配置
                    if (!localStorage.getItem("config")) {
                        localStorage.setItem("config", JSON.stringify({ HideMessageList: [] }))
                    }
                    setUserInfo(data.data)
                    setId(data.data.Id)
                    // 获取会话列表
                    await getSessionList()
                    //获取历史消息
                    await getHistoryContent()
                    // 获取好友列表
                    await getFriendList()
                    // 获取社区列表
                    await getCommunityList()
                    // 初始化socket
                    initSocket()
                    router.replace({ path: '/home' });
                    window.location.reload()
                }
            } else {
                alert("账号或者密码错误");
            }
        }
    })
}

const resetForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.resetFields()
}

// 背景
import { Particle } from 'jparticles'
import { onMounted } from "vue";
onMounted(() => {
    new Particle('#box', config)
})
const config = {
    // 两粒子圆心点之间的直线距离
    proximity: 90,
    // 定位点半径 100 以内（包含）的所有粒子，圆心点之间小于等于 proximity 值，则连线
    range: 100,
} 
</script>

<style scoped>
.demo-ruleForm {
    width: 400px;
    height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

.back>#box {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
}

.el-input {
    width: 300px;
}

.login {
    width: 100%;
    height: 100%;
    position: relative;
}

.front,
.back {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
}

.front {
    display: flex;
    z-index: 999;
}

.left {
    flex: 2;
    display: flex;
    justify-content: center;
    align-items: center;
}

.right {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
}

.right .box {
    background-color: white;
    box-shadow: 0 0 1px 1px rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    padding: 15px 0;
    position: relative;

}

::v-deep .el-input {
    --el-input-focus-border-color: #07c160;
}

.right .box>.navigate {
    position: absolute;
    top: 15px;
    right: 15px;
    color: gray;
    text-decoration: none;
}

.right .box>.navigate:hover {
    color: #07c160;
}

::v-deep .el-form-item {
    margin: 15px;
}

::v-deep .el-button:hover {
    background-color: #07c16119;
    border-color: #07c160;
    color: #07c160;
    outline: none;
}
</style>