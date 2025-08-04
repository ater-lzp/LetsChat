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
                    <router-link class="navigate" to="/login">登录</router-link>
                    <h1>注册</h1>
                    <el-form ref="ruleFormRef" style="max-width: 600px" :model="ruleForm" status-icon :rules="rules"
                        label-width="auto" class="demo-ruleForm">
                        <el-form-item label="邮箱" prop="email">
                            <el-input v-model.trim="ruleForm.email" type="email" autocomplete="off" />
                        </el-form-item>
                        <el-form-item label="姓名" prop="name">
                            <el-input v-model.trim="ruleForm.name" type="text" autocomplete="off" />
                        </el-form-item>
                        <el-form-item label="昵称" prop="nickName">
                            <el-input v-model.trim="ruleForm.nickName" type="text" autocomplete="off" />
                        </el-form-item>
                        <el-form-item label="密码" prop="pass">
                            <el-input v-model.trim="ruleForm.pass" type="password" autocomplete="off" show-password />
                        </el-form-item>
                        <el-form-item label="确认密码" prop="checkPass">
                            <el-input v-model.trim="ruleForm.checkPass" type="password" autocomplete="off"
                                show-password />
                        </el-form-item>
                        <el-form-item label="验证码" prop="verifyCode">
                            <div>
                                <el-input style="width: 180px;" v-model.trim="ruleForm.verifyCode" autocomplete="off"  />
                                <el-button style="width: 120px;"  class="verifyCode" @click="getVerifyCode" :disabled="!isAble || isSleep">{{
                                    btn_content }}</el-button>
                            </div>
                        </el-form-item>
                        <el-form-item>
                            <el-button color="#07c160" @click="submitForm(ruleFormRef)">
                                注册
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
import { ElMessage } from 'element-plus'
import { reactive, ref, computed } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useRouter } from "vue-router";
const router = useRouter()
import { do_signUp, sendCode, checkVerityCode } from "../ts/user";
const timestamp = ref('')
const ruleFormRef = ref<FormInstance>()
// const { setId, setUserInfo, getHistoryContent, getSessionList, initSocket, getFriendList } = useCounterStore();
const btn_content = ref('获取验证码')
const isSleep = ref(false)
// 校验规则
const validatePass = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入密码'))
    } else
        callback()
}

function sleep(timeout: number) {
    let time = 0
    isSleep.value = true
    const temp = setInterval(() => {
        btn_content.value = `${timeout - ++time}s`
        if (timeout <= time) {
            isSleep.value = false
            btn_content.value = '重新获取验证码'
            clearTimeout(temp)
        }
    }, 1000);
}

const validateEmail = (rule: any, value: any, callback: any) => {
    const reg = /^[a-zA-Z0-9_-]+@(163|qq|126|tom|gmail).(com|cn|org)$/
    if (value === '') {
        callback(new Error('请输入邮箱'))
    } else if (!reg.test(value)) {
        callback(new Error("邮箱格式有误"))
    } else {
        callback()
    }
}

const isAble = computed(() => ruleForm.email != '' && /^[a-zA-Z0-9_-]+@(163|qq|126|tom|gmail).(com|cn|org)$/.test(ruleForm.email))
const validateName = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入姓名'))
    } else
        callback()
}
const validateNickName = (rule: any, value: any, callback: any) => {
    console.log(value);

    if (value === '') {
        callback(new Error('请输入昵称'))
    } else
        callback()
}
const validateCheckPass = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请再次输入密码'))
    } else if (value !== ruleForm.pass) {
        callback(new Error('两次输入密码不一致!'))
    } else {
        callback()
    }
}
const validateVerifyCode = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入验证码'))
    } else
        callback()
}
const ruleForm = reactive({
    pass: '',
    email: '',
    nickName: '',
    name: '',
    checkPass: '',
    verifyCode: '',
})

const rules = reactive<FormRules<typeof ruleForm>>({
    pass: [{ validator: validatePass, trigger: 'blur' }],
    email: [{ validator: validateEmail, trigger: 'blur' }],
    nickName: [{ validator: validateNickName, trigger: 'blur' }],
    name: [{ validator: validateName, trigger: 'blur' }],
    checkPass: [{ validator: validateCheckPass, trigger: 'blur' }],
    verifyCode: [{ validator: validateVerifyCode, trigger: 'blur' }]
})
async function getVerifyCode() {
    timestamp.value = String(Date.now())
    const res = await sendCode(ruleForm.email, timestamp.value)
    if (res.status) {
        sleep(20)
        ElMessage({
            message: res.data,
            type: 'success',
            duration: 1000
        })
    } else {
        ElMessage({
            message: res.data,
            type: 'warning',
            duration: 1000
        })

    }
}
const submitForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            const { email, name, nickName, pass, verifyCode } = ruleForm
            // 校验验证码
            const res1 = await checkVerityCode(verifyCode, timestamp.value)
            if (!res1.status) {
                return ElMessage({
                    message: '验证码错误',
                    type: 'warning',
                    duration: 1000
                })
            }
            const res2 = await do_signUp(email, pass, nickName, name)
            if (res2.status) {
                ElMessage({
                    message: res2.data,
                    type: 'success',
                    duration: 1000
                })
                router.push('/login')
            } else {
                ElMessage({
                    message: res2.data,
                    type: 'error',
                    duration: 1000
                })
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
import { t } from '@wangeditor/editor';
onMounted(() => {
    new Particle('#box', config)
})
const config = {
    color: '#25bfff',
    lineShape: 'cube',
    range: 2000,
    proximity: 100,
    // 开启视差效果
    parallax: true,
} 
</script>

<style scoped>
.demo-ruleForm {
    width: 400px;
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

::v-deep .el-input {
    --el-input-focus-border-color: #07c160;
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
    margin: 10px;
}

::v-deep .el-form-item__content>div {
    display: flex;
    width: 300px;
}

.verifyCode {
    margin: 0 0 0 1px;
}

::v-deep .el-button:hover {
    background-color: #07c16119;
    border-color: #07c160;
    color: #07c160;
    outline: none;
}
</style>