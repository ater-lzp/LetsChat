<template>
    <div class="publish">
        <Toolbar style="border-bottom: 1px solid #ccc" :editor="editorRef" :defaultConfig="toolbarConfig"
            :mode="mode" />
        <Editor style="height: 500px; overflow-y: hidden;" v-model="valueHtml" :defaultConfig="editorConfig"
            :mode="mode" @onCreated="handleCreated" />
    </div>
</template>

<script setup lang="ts">
import '@wangeditor/editor/dist/css/style.css' // 引入 css
import { onBeforeUnmount, ref, shallowRef, defineEmits,watch } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import { ElMessage } from "element-plus";
const mode = ref('default')
// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef()

// 内容 HTML
const valueHtml = ref('')
const emit = defineEmits(['publishCommunity'])
watch(() => valueHtml.value, (newValue) => {
    emit('publishCommunity', newValue)
})
const toolbarConfig = {}
const editorConfig = {
    MENU_CONF: {
        uploadImage: {
            // 上传图片的配置
            server: '/api/user/uploadFile',
            fieldName: 'file',
            maxFileSize: 10 * 1024 * 1024, // 10M
            customInsert(res: any, insertFn: Function) {
                const { data: [{ originalname, path }] } = res
                // 从 res 中找到 url alt href ，然后插入图片
                insertFn(`api/user/getFile?url=${path}`, originalname)
            },
            onError(file: File, err: any, res: any) {  // TS 语法
                ElMessage.error('上传图片失败,文件超过10MB')
            },
        },
        uploadVideo: {
            server: '/api/user/uploadFile',
            fieldName: 'file',
            maxFileSize: 200 * 1024 * 1024, // 200M
            customInsert(res: any, insertFn: Function) {
                const { data: [{ path }] } = res
                // 从 res 中找到 url poster ，然后插入视频
                insertFn(`api/user/getFile?url=${path}`)
            },
            onError(file: File, err: any, res: any) {  // TS 语法
                ElMessage.error('上传视频失败,文件超过200MB')
            },
        }
    }, placeholder: '请输入内容...'
}

// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
    const editor = editorRef.value
    if (editor == null) return
    editor.destroy()
})

const handleCreated = (editor: any) => {
    editorRef.value = editor // 记录 editor 实例，重要！
}

</script>

<style scoped>
.publish {
    box-shadow: 0 0 0 1px lightgray;
}
</style>