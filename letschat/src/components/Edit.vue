<template>
    <div class="edit">
        <ul>
            <li>
                <div>
                    <span>
                        <el-popover :width="300" inert     trigger="click"                        >
                            <template #reference>
                                <span class="letschat letschat-daxiao" title="表情"></span>
                            </template>
                            <template #default>
                                <div>
                                    <EmojiPicker :native="true" @select="onSelectEmoji" />
                                </div>
                            </template>
                        </el-popover>
                    </span>
                    <span>
                        <span class="letschat letschat-wenjian" title="发送文件" @click="openUpload"></span>
                        <input class="upload" multiple type="file" @change="handleUpload" ref="upload">
                    </span>
                </div>
                <div>
                    <span>
                        <span class="letschat letschat-tel" title="语音通话" @click="callAudio"></span>
                    </span>
                    <span>
                        <span class="letschat letschat-shipintonghua" title="视频通话" @click="callVideo"></span>
                    </span>
                </div>
            </li>
            <li>
                <el-scrollbar class="scrollbar">
                    <div class="editor" ref="editor" contenteditable @keyup.enter.prevent="handleKeyUp"
                        @paste="handleFile">
                    </div>
                </el-scrollbar>
            </li>
            <li>
                <el-button @click="handleClick" color="#07c160" style="width: 80px; height: 30px;">发送</el-button>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import EmojiPicker from 'vue3-emoji-picker'
import 'vue3-emoji-picker/css'
import { ref, reactive, defineProps } from "vue";
import { useUploadFile } from "../ts/common";
import Conversition from "../class/Conversition";
import { useCounterStore } from "../stores/index";
import { now } from "../tools/time";
import { base64ToFile } from "../tools/base64tofile";
import { ElMessage } from "element-plus";

const upload = ref<HTMLElement | null>(null)
const { getId, getUserInfo, contentList, doSendMessage } = useCounterStore();
const props = defineProps({
    SendMessage: {
        type: Function,
        required: true
    }, remoteId: {
        type: Number,
        required: true
    }, callVideo: {
        type: Function,
        required: true
    }, callAudio: {
        type: Function,
        required: true
    }
})

const fileList = reactive<Blob[]>([])
const editor = ref<HTMLDivElement | null>(null)
function handleUpload(e: Event) {
    const files = (e.target as HTMLInputElement).files
    if (!files)
        return
    for (const file of files) {
        switch (file.type.split('/')[0]) {
            case 'image':
                // 上传图片
                sendImageMessage({ data: file, type: 'image' })
                break;
            case 'image':
                // 上传视频

                break;
            default:
                //文件文件                    
                sendFileMessage({
                    data: { cover: createFileDom(file).src, file: file }, type: 'file'
                })
                break;
        }
    }
}
function handleKeyUp(e: KeyboardEvent) {
    handleEnter(e)
    newline(e)
}
function handleEnter(e: KeyboardEvent) {
    if (e.ctrlKey && e.key === 'Enter')
        return
    if (e.key === 'Enter')
        handleClick()
}
function newline(e: KeyboardEvent) {
    if (e.ctrlKey && e.key === 'Enter') {
        insertNode(document.createElement('br'))
        insertNode(document.createElement('br'))
    }
}
function openUpload() {
    upload.value?.click()
}
function handleClick() {
    if (!editor.value?.innerHTML)
        return
    const arr = splitDOM(editor.value?.innerHTML)
    arr.forEach(item => {
        switch (item.type) {
            case "text":
                sendTextMessage(item.data)
                break;
            case "image":
                sendImageMessage(item)
                break;
            case "file":
                sendFileMessage(item)
                break;
        }
    })
}

// 发送文本消息
function sendTextMessage(message: string) {
    if (!editor.value || !props.SendMessage) return
    props.SendMessage(message)
    editor.value.innerHTML = ''
}
// 发送图片消息
async function sendImageMessage(fileObj: any) {
    if (!editor.value) return
    // 上传文件
    let { data } = fileObj
    if (typeof data === 'string') { //是base64则转为file
        data = base64ToFile(data, `LetsChat图片.${(data.split(';')[0].slice(5)).split('/')[1]}`, data.split(';')[0].slice(5))
    }
    const res = await useUploadFile([data])
    if (res.status) {
        const content = {
            data: res.data[0].path,
        }
        const conversition = new Conversition(getId(), props.remoteId, JSON.stringify(content), '1', '0', String(Date.now()), now(), '', '', '', '', '0', getUserInfo().Avatar, '0', '0')
        contentList.push(conversition)
        // 执行发送消息
        let data = {
            Conversition: conversition,
            ReciverId: props.remoteId,
            Sender: getUserInfo(),
        };
        doSendMessage(data)
    } else {
        ElMessage.error(res.data)
        contentList.pop()
    }
    editor.value.innerHTML = ''
}
// 发送文件消息
async function sendFileMessage(fileObj: any) {
    const { data } = fileObj
    if (!editor.value) return
    try {
        let { cover, file } = data
        const orderCover = cover
        cover = await fetch(cover)
        cover = await cover.blob()
        cover = new File([cover], `cover_${file.name}.svg`, { type: cover.type })
        const conversition = new Conversition(getId(), props.remoteId, JSON.stringify({ cover: `${orderCover}`, data: '' }), '3', '0', String(Date.now()), now(), '', '', '', '', '0', getUserInfo().Avatar, '0', '0')
        contentList.push(conversition)
        const res = await useUploadFile([cover, file])
        if (res.status) {
            const content = {
                cover: res.data[0].path,
                data: res.data[1].path
            }
            contentList[contentList.length - 1].Content = JSON.stringify(content)
            // 执行发送消息
            let data = {
                Conversition: conversition,
                ReciverId: props.remoteId,
                Sender: getUserInfo()
            };
            doSendMessage(data)
        } else {
            ElMessage.error(res.data)
            contentList.pop()
        }
    } catch (error) {
        console.log(error);
    }
    editor.value.innerHTML = ''
}
function onSelectEmoji(emoji: any) {
    if (!editor.value) return
    // 创建 Range 对象
    const range = document.createRange();
    // 创建 Selection 对象
    const selection = window.getSelection();
    if (range && selection) {
        // 选择整个 div 内容
        range.selectNodeContents(editor.value);
        // 移动光标到 div 的末尾
        range.collapse(false);
        // 清除当前的选择
        selection.removeAllRanges();
        // 添加新的 Range
        selection.addRange(range);
    }
    insertNode(document.createTextNode(emoji.i))
}
function handleFile(event: ClipboardEvent) {
    if (!event.clipboardData) return
    const files = event.clipboardData.files;
    const filesLen = files.length;
    if (!filesLen) return
    event.preventDefault();
    if (files) {
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            // 判断粘贴内容类型
            switch (file.type.split('/')[0]) {
                case 'image':
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        const img = new Image();
                        img.src = e.target?.result as string;
                        img.classList.add('image')
                        // editor.value?.appendChild(img);
                        insertNode(img)
                    };
                    reader.readAsDataURL(file);
                    break;
                default:
                    // 其他类型文件
                    insertNode(createFileDom(file));
                    fileList.push(file)
                    break;
            }
        }
    }
}
/**
 *  将指定节点插入到光标位置
 * @param {DOM} fileDom dom节点
 */
function insertNode(dom: HTMLElement | Text) {
    // 获取光标
    const selection = window.getSelection();
    if (!selection)
        return
    // 获取选中的内容
    const range = selection.getRangeAt(0);
    // 删除选中的内容
    range.deleteContents();
    // 将节点插入范围最前面添加节点
    range.insertNode(dom);
    // 将光标移到选中范围的最后面
    selection.collapseToEnd();
}
/**
 * 返回文件卡片的DOM
 * @param {File} file 文件
 * @returns 返回dom结构
 */
function createFileDom(file: any) {
    const size = file.size / 1024;
    let extension = "未知文件";
    if (file.name.indexOf(".") >= 0) {
        const fileName = file.name.split(".");
        extension = fileName.pop();
    }
    const templte = `
  <rect
    x="2"
    y="0"
    width="405"
    height="75"
    fill="none"
    stroke="rgb(208,208,208)"
  />
  <polygon
    points="15 13,36 13,50 30,50 60,15 60"
    fill="rgb(152,251,152)"
    stroke="rgb(7,193,96)"
    stroke-width="2"
  />
  <polygon points="36 13,36 30,50 30" fill="rgb(7,193,96)" />
  <text
    x="32"
    y="50"
    font-size="10"
    text-anchor="middle"
    fill="rgb(7,193,96)"
  >
   ${extension}
  </text>
  <text x="63" y="30" font-size="16">${file.name || "未命名文件"}</text>
  <text x="63" y="52" font-size="14">${size.toFixed(1)}K</text>
`;
    const dom = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    dom.setAttribute("width", "409");
    dom.setAttribute("height", "77");
    dom.innerHTML = templte;
    const svg = new XMLSerializer().serializeToString(dom);
    const blob = new Blob([svg], {
        type: "image/svg+xml;charset=utf-8",
    });
    const imageUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.src = imageUrl;
    img.classList.add('file')
    return img;
}

/**
 * 分割dom
 * @param DOMText dom字符串
 */
function splitDOM(DOMText: string) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(DOMText, 'text/html');
    const body = doc.body;

    const result: (any)[] = [];
    let currentNode = (body.firstChild as HTMLImageElement);
    let fileIndex = 0;
    while (currentNode) {
        if (currentNode.nodeType === Node.TEXT_NODE) {
            result.push({
                type: 'text',
                data: currentNode.textContent
            });
        } else if (currentNode.nodeType === Node.ELEMENT_NODE && currentNode.nodeName.toLowerCase() === 'img') {
            switch (currentNode.className) {
                case "image":
                    result.push({
                        type: 'image',
                        data: currentNode.src
                    });
                    break;
                case "file":
                    result.push({
                        type: 'file',
                        data: {
                            cover: currentNode.src,
                            file: fileList[fileIndex++]
                        }
                    });
                    break;
                default:
                    break;
            }
        }
        currentNode = (currentNode.nextSibling as HTMLImageElement);
    }
    return result
}

</script>

<style scoped>
.edit {
    width: 100%;
    height: 100%;
}

ul {
    list-style-type: none;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
}

li:nth-child(1) {
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

::v-deep .v3-emoji-picker {
    width: 100%;
    height: 350px;
    box-shadow: none;
    border-radius: 0px;
}

li:nth-child(2) {
    height: 170px;
}

li:nth-child(3) {
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
}

.scrollbar,
::v-deep .el-scrollbar__view,
.editor {
    width: 100%;
    height: 100%;
    outline: none;
    word-wrap: break-word;
    white-space: pre-wrap;
}

.editor ::v-deep .image {
    width: 100px;
}

.letschat {
    font-size: x-large;
    color: rgb(92, 92, 92);
    margin: 0 5px;
}

.letschat:hover {
    color: #07c160;
}

/* 文件卡片 */

::v-deep .file-container {
    height: 75px;
    width: 405px;
    box-sizing: border-box;
    border: 1px solid rgb(208, 208, 208);
    padding: 13px;
    display: flex;
    justify-content: start;
    gap: 13px;
    background-color: #ffffff;
}

::v-deep .file-container .image {
    height: 100%;
    object-fit: scale-down;
}

::v-deep .file-container .title {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.upload {
    display: none;
}
</style>