<template>
    <div class="logo">
        <div id="box"></div>
        <!-- <img src="/images/ico/LOGO_gray.png" height="150" alt="Let'sChat"> -->
        <!-- <div class="eyes">
            <div class="box"  v-for="i in 96 " :key="i">
                <div class="eye" ref="eyes">
                <div class="pupil"></div>
            </div>
            </div>
        </div> -->
    </div>
</template>

<script setup lang="ts">
import { Snow } from 'jparticles'
import { hauban,huaduo } from "../tools/flower";
import { onMounted } from "vue";
onMounted(() => {
    new Snow('#box',config)
})
const config ={
    maxR: 12,
    minR: 6,
    maxSpeed: 0.1,
    num:1,
    shape: [
        hauban,
        huaduo
    ],
    // 开启自旋
    spin: true,
    spinMaxSpeed:1
} 
// import { ref, defineExpose, onMounted } from "vue";
// onMounted(() => {
//     (eyes.value as HTMLDivElement[])?.forEach(eye => {
//         setRandomInterval(eye)
//     })
// })
// const eyes = ref<HTMLDivElement[] | null>(null)
// defineExpose({
//     handleMove
// })
// function handleMove(e: MouseEvent) {
//     eyes.value?.forEach(eye => {
//         const pupil: HTMLDivElement | null = eye.querySelector('.pupil')
//         if (!pupil) {
//             return
//         }
//         // 获取眼睛中心点
//         const eyeRect = eye.getBoundingClientRect()
//         const x = eyeRect.left + eyeRect.width / 2
//         const y = eyeRect.top + eyeRect.height / 2

//         // 获取鼠标位置
//         const mouseX = e.clientX
//         const mouseY = e.clientY

//         // 计算距高比例
//         const distanceX = (mouseX - x) / eyeRect.width
//         const distanceY = (mouseY - y) / eyeRect.height

//         // 距离
//         const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY)
//         const maxDistance = 0.9
//         const scale = Math.min(distance, maxDistance)

//         //计算吸附效果
//         const angle = Math.atan2(distanceY, distanceX)
//         const pupilX = Math.cos(angle) * scale * (eyeRect.width / 2 - (pupil as HTMLDivElement).offsetWidth / 2)
//         const pupilY = Math.sin(angle) * scale * (eyeRect.height / 2 - (pupil as HTMLDivElement).offsetHeight / 2)

//         // 更新瞳孔位置
//         pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`

//         // 设置阴影
//         const shadowOffsetX = pupilX / 4
//         const shadowOffsetY = pupilY / 4
//         const shadowBlur = 6
//         eye.style.boxShadow = `inset ${shadowOffsetX}px ${shadowOffsetY}px  ${shadowBlur}px rgba(0, 0, 0, 0.5)`

//     })
// }

// // 定义随机时间间隔
// function getRandomTime(min: number, max: number): number {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// // 定义递归函数设置定时器
// function setRandomInterval(eye: HTMLDivElement) {
//     const interval = setTimeout(() => {
//         eye.style.height = '0px';
//         const temp = setTimeout(() => {
//             eye.style.height = '80px';
//             clearTimeout(temp);
//         }, 500);
//         clearTimeout(interval);
//         // 递归调用，设置新的随机时间间隔
//         setRandomInterval(eye);
//     }, getRandomTime(1000, 5*60*1000));
// }

</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
}

.logo {
    width: 100%;
    height: 100%;
}

#box {
    width: 100%;
    height: 100%;
}
</style>