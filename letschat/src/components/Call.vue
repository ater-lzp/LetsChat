<template>
    <div id="root" ref="root">
        <ol>
            <li>
                <video id="my_video" ref="my_video" playsinline muted autoplay></video>
                <video id="anohter_video" ref="anohter_video" playsinline autoplay></video>
            </li>
        </ol>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, defineProps, ref, reactive } from "vue";
const anohter_video = ref(null)
const root = ref(null)
const my_video = ref(null)
const props = defineProps({
    id: {
        type: Number,
        required: true
    },
    remoteId: {
        type: Number,
        required: true
    },
    roomId: {
        type: String,
        required: true
    },
    type: {
        type: Number,
        required: true
    }
})
import config from "../tools/webRTC/js/config.js";
import { listen } from "../tools/webRTC/js/mian.js";
const parmes = reactive<{
    roomId: null | string,
    my_video: null | HTMLElement,
    my_video_id: "my_video",
    anohter_video_id: "anohter_video",
    root: null | HTMLElement
}>({
    roomId: null,
    my_video: null,
    my_video_id: "my_video",
    anohter_video_id: "anohter_video",
    root: null
})
let temp: { handle_click_join: any; handle_click_leave: any; };
onMounted(() => {
    config.local_userId = props.id;
    config.remoteUid = props.remoteId;
    config.roomId = props.roomId;
    config.local_video = my_video.value
    config.remote_video = anohter_video.value
    config.type = props.type
    // ---------
    parmes.roomId = props.roomId
    parmes.my_video = my_video.value
    parmes.root = root.value
    temp = listen(parmes)
    temp.handle_click_join()
})
onUnmounted(() => {
    temp.handle_click_leave()
})
</script>

<style scoped>
#root {
    height: 100%;
    width: 100%;
}

ol {
    list-style-type: none;
    width: 100%;
    height: 100%;
}

li {
    width: 100%;
    height: 100%;
    position: relative;
}

#my_video,
#anohter_video {
    position: absolute;
    left: 0;
    top: 0;
}

#anohter_video {
    z-index: 999;
    width: 25%;
    height: 25%;
}

#my_video {
    z-index: 1;
    width: 100%;
    height: 100%;
}
</style>