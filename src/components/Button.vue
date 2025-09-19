<script setup lang="ts">
import { computed, onBeforeMount, onBeforeUnmount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, ref, toRef, toRefs, unref, watchEffect } from 'vue';

interface Props {
    name: string;
    count: number;
    isRed?: boolean;
    onDouble:VoidFunction
}
const props = defineProps<Props>();
const { name, count, onDouble } = toRefs((props));

const wrapperRef = ref<HTMLDivElement | null>(null);

const double = computed(()=> count.value * 2);


const unrVal = unref(count);
const inrVal  = toRef(unrVal);

// watch(() => name.value, (newVal, oddVal) => {
//     console.log('View 💕-> oddVal',oddVal);
//     console.log('View 💕-> newVal',newVal);
// });

watchEffect(() => {
    // console.log('View 💕-> count',count.value);
});

onBeforeMount(() => {
    console.log('View 💕-> onBeforeMount');
});
onMounted(() => {
    console.log('View 💕-> onMounted');
});

onBeforeUpdate(() => {
    console.log('View 💕-> onBeforeUpdate');
});
onUpdated(() => {
    console.log('View 💕-> onUpdated');
});

onBeforeUnmount(() => {
    console.log('View 💕-> onBeforeUnmount');
});
onUnmounted(() => {
    console.log('View 💕-> onUnmounted');
});





const emit = defineEmits<{
    (e:'reIncrease', data:number): void;
}>()

const onReIncrease = () => {
    emit('reIncrease', 5);
};

defineExpose({
    wrapperRef,
    onReIncrease
});



</script>

<template>
<div class="wrapper" ref="wrapperRef">
    <button>{{ name }}: {{ count }}</button>
   <button @click="onDouble">Double: {{ double }}</button>
   <button @click="onReIncrease">increase 5</button>
</div>
<br />
</template>

<style scoped>
</style>
