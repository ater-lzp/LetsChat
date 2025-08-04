<template>
    <div class="home">
        <h1>欢迎来到LetsChat后台管理系统</h1>
        <div>
            <div id="main"></div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import * as echarts from 'echarts';
import { getUserList } from "../../../ts/user";
const myChart = ref<any | null>(null)
const datalist = reactive<any[]>([])
const index = ref(1)
const limit = ref(20)
const getDatalist = async () => {
    try {
        const data = await getUserList(index.value, limit.value, 'any')
        if (data.status) {
            datalist.push(...data.data)
            index.value++
            if (data.data.length >= limit.value) {
                await getDatalist()
            }
        }
    } catch (error) {
        console.log(error);
    }
}

const option = ref({
    title: {
        text: '用户在线状态分布',
        left: 'center'
    },
    tooltip: {
        trigger: 'item'
    },
    legend: {
        orient: 'vertical',
        left: 'left'
    },
    series: [
        {
            name: '用户数量',
            type: 'pie',
            radius: '50%',
            data: [
                { value: 0, name: '在线用户' },
                { value: 0, name: '离线用户' },
            ],
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }
    ]
})
onMounted(async () => {
    // 获取数据
    await getDatalist()
    myChart.value = echarts.init(document.getElementById('main'));
    datalist.forEach(item => {
        if (item.OnlineState == "0") {

            option.value.series[0].data[1].value += 1
        } else {
            option.value.series[0].data[0].value += 1
        }
    })
    myChart.value.setOption(option.value)
})

</script>

<style scoped>
.home {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.home>div {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}

h1 {
    text-align: center;
    padding: 20px 0;
}

#main {
    width: 600px;
    height: 400px;
    margin: 100px auto;
}
</style>