<template>
    <div class="menu" @contextmenu="showMenu">
        <slot></slot>
        <ol ref="menu">
            <li v-for="(data, index) in datalist" :key="index" @click="data.method($event,item)">{{ data.name }}</li>
        </ol>
    </div>
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted, defineProps } from "vue";
defineProps({
    datalist: {
        type: Array,
        default: []
    },
    item: {
        type: Object
    }
})
const menu = ref<HTMLElement | null>(null)
const hideMenu = () => {
    document.querySelectorAll('.menu>ol').forEach((ele: Element) => {
        if ((ele as HTMLElement).style.display == 'block') (ele as HTMLElement).style.display = 'none'
    })
}
const showMenu = (e: MouseEvent) => {
    hideMenu()
    e.preventDefault();
    const x = e.clientX
    const y = e.clientY
    if (menu.value) {
        menu.value.style.display = `block`;
        menu.value.style.left = `${x}px`;
        menu.value.style.top = `${y}px`;
    }
}
onMounted(() => {
    document.addEventListener('click', hideMenu)
})
onBeforeUnmount(() => {
    document.removeEventListener('click', hideMenu)
})
</script>

<style scoped>
.menu {
    float: left;
}

* {
    margin: 0;
    padding: 0;
}

.menu ol {
    list-style-type: none;
    border: lightgray 1px solid;
    position: fixed;
    display: none;
    z-index: 999;
    background-color: white;
    color: black;
}

.menu ol>li {
    height: 25px;
    background-color: white;
    line-height: 25px;
    padding: 0 20px;
    font-size: 13px;
}

.menu ol>li:hover {
    background-color: rgba(128, 128, 128, 0.4);
}
</style>