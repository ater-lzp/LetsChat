<template>
    <div id="userInfo">
        <el-form ref="ruleFormRef" style="max-width: 600px" :model="ruleForm" status-icon :rules="rules"
            label-width="auto" class="demo-ruleForm">
            <el-form-item label="修改">
                <el-switch v-model="repair" />
            </el-form-item>
            <el-form-item label="头像" prop="avatar">
                <el-upload class="avatar-uploader" action="#" :show-file-list="false" :auto-upload="false"
                    :disabled="!repair" :on-change="handleAvatarChange">
                    <img v-if="ruleForm.avatar" width="80" height="80" :src="ruleForm.avatar" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon">
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="姓名" prop="name">
                <el-input :disabled="!repair" v-model.trim="ruleForm.name" type="text" name="name" autocomplete="off" />
            </el-form-item>
            <el-form-item label="昵称" prop="nickName">
                <el-input :disabled="!repair" v-model.trim="ruleForm.nickName" type="text" name="nickName"
                    autocomplete="off" />
            </el-form-item>
            <el-form-item label="个性签名" prop="personalitySign">
                <el-input :disabled="!repair" v-model.trim="ruleForm.personalitySign" type="textarea"
                    name="personalitySign" autocomplete="off" />
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
                <el-input disabled v-model.trim="ruleForm.email" type="email" name="email" autocomplete="off" />
            </el-form-item>
            <el-form-item label="地址" prop="region">
                <el-cascader :disabled="!repair" v-model="ruleForm.region" :options="options" name="region" placeholder="地址"/>
            </el-form-item>
            <el-form-item label=" ">
                <el-button color="#07c160" @click="submitForm(ruleFormRef)" :disabled="!repair">保存修改</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script setup lang="ts">
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useUploadFile } from "../../ts/common";
import { doUpdateUser } from "../../ts/user";
import { useCounterStore } from "../../stores/index";
import { reactive } from "vue";
const { getUserInfo, setUserInfo } = useCounterStore()
import { ref, computed } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { region } from "../../tools/region";
const repair = ref(false)
const ruleForm = reactive<{
    email: string,
    nickName: string,
    name: string,
    avatar: string,
    region: string | string[],
    personalitySign: string
}>({
    email: getUserInfo().Email,
    nickName: getUserInfo().NickName,
    name: getUserInfo().Name,
    avatar: 'api/user/getFile?url=' + getUserInfo().Avatar,
    region: getUserInfo().Region ? getUserInfo().Region.split(' ') : '',
    personalitySign: getUserInfo().PersonalitySign
})
const avatarFile = ref<null | File>(null)

type Option = {
    value: string
    label: string
    children?: Option[]
}
type RegionType = {
    [key: string]: string;
};
type RegionType2 = {
    [key: string]: RegionType;
};
const ruleFormRef = ref(null)
// 省市列表
const options = computed(() => {
    const options = <Option[]>[]
    const reg = <RegionType>region[0];
    for (const key in reg) {
        options.push({
            value: reg[key],
            label: reg[key],
            children: []
        })
        const reg2 = <RegionType2>region
        for (const key2 in reg2[key]) {
            options[options.length - 1].children!.push({
                value: reg2[key][key2],
                label: reg2[key][key2]
            })
        }
    }
    return options;
})

const validateNickName = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入昵称'))
    } else
        callback()
}
const validateName = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入姓名'))
    } else
        callback()
}
const rules = reactive<FormRules<typeof ruleForm>>({
    nickName: [{ validator: validateNickName, trigger: 'blur' }],
    name: [{ validator: validateName, trigger: 'blur' }],
})
// 上传头像
const handleAvatarChange = (file: any) => {
    avatarFile.value = file.raw
    if (!file.raw.type.includes('image/')) {
        ElMessage.error('不是图片文件')
        return false
    } else if (file.raw.size / 1024 / 1024 > 10) {
        ElMessage.error('图片不能超过 10MB!')
        return false
    }
    ruleForm.avatar = URL.createObjectURL(file.raw)
    return true
}
const submitForm = (formEl: FormInstance | null) => {
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            if (avatarFile.value) {
                const res = await useUploadFile([avatarFile.value])
                if (res.status) {
                    ruleForm.avatar = res.data[0].path
                } else {
                    ElMessage.error(res.data)
                    return
                }
            } else ruleForm.avatar = ruleForm.avatar.split('=')[1]
            ruleForm.region = ruleForm.region ? `${ruleForm.region[0]} ${ruleForm.region[1]}` : ''
            const res = await doUpdateUser(ruleForm.email, ruleForm.name, ruleForm.nickName, ruleForm.personalitySign, ruleForm.region, ruleForm.avatar)
            if (res.status) {
                ElMessage.success('修改成功')
                setUserInfo({
                    Id: getUserInfo().Id,
                    Name: ruleForm.name,
                    NickName: ruleForm.nickName,
                    PersonalitySign: ruleForm.personalitySign,
                    Mobile: getUserInfo().Mobile,
                    Region: ruleForm.region,
                    Avatar: ruleForm.avatar,
                    Email: ruleForm.email,
                    OutTradeNo: getUserInfo().OutTradeNo,
                    NoCode: getUserInfo().NoCode,
                    OnlineState: getUserInfo().OnlineState,
                })
                ruleForm.avatar = 'api/user/getFile?url=' + ruleForm.avatar
                ruleForm.region = ruleForm.region.split(' ')
            } else {
                ElMessage.error(res.data)
            }
        }
    })
}
</script>

<style scoped>
#userInfo {
    width: 100%;
}

::v-deep .el-input {
    --el-input-focus-border-color: #07c160;
}

::v-deep .el-textarea__inner:hover {
    box-shadow: 0 0 0 1px #07c160;
    outline: none;
}

::v-deep .el-textarea__inner:focus {
    box-shadow: 0 0 0 1px #07c160;
    outline: none;
}

::v-deep .el-switch.is-checked .el-switch__core {
    background-color: #07c160;
    border-color: #07c160;
}
</style>

<style>
.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 80px;
    height: 80px;
    text-align: center;
}

.el-cascader-node.is-active,
.el-cascader-node.in-active-path {
    color: #07c160;
}
</style>