<template>
    <div id="notice">
        <el-form ref="ruleFormRef" style="max-width: 600px" status-icon label-width="auto" class="demo-ruleForm">
            <el-form-item label="通知音">
                <el-switch v-model="impart.playAudio" />
            </el-form-item>
            <el-form-item label="来电铃声">
                <el-select popper-class="custom-dropdown" :popper-append-to-body="false" v-model="impart.ringtones_url" placeholder="Select" size="large" style="width: 240px">
                    <el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item label="通知提示">
                <el-select popper-class="custom-dropdown" :popper-append-to-body="false" v-model="impart.notice_url" placeholder="Select" size="large" style="width: 240px">
                    <el-option v-for="item in options1" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
        </el-form>
    </div>
</template>

<script setup lang="ts">
import { useCounterStore } from "../../stores/index";
const { impart } = useCounterStore()

const options1 = [
    {
        value: '/audio/滴水.mp3',
        label: '滴水'
    },
    {
        value: '/audio/叮.mp3',
        label: '叮'
    },
    {
        value: '/audio/叮咚.mp3',
        label: '叮咚'
    },
    {
        value: '/audio/厚重.mp3',
        label: '厚重'
    },
    {
        value: '/audio/门铃.mp3',
        label: '门铃'
    },
    {
        value: '/audio/清脆.mp3',
        label: '清脆'
    },
    {
        value: '/audio/羊叫.mp3',
        label: '羊叫'
    }
]
const options2 = [
    {
        value: '/audio/手机震动.mp3',
        label: '手机震动'
    },
    {
        value: '/audio/旧电话铃声.mp3',
        label: '旧电话铃声'
    },
    {
        value: '/audio/跳动.mp3',
        label: '跳动'
    },
]
</script>

<style scoped>
#notice {
    width: 100%;
    height: 100%;
}

::v-deep .el-switch.is-checked .el-switch__core {
    background-color: #07c160;
    border-color: #07c160;
}

::v-deep .el-select__wrapper.is-focused {
    box-shadow: 0 0 0 1px #07c160;
}
</style>