<script setup lang="ts">
import type { ICourse } from '@/stores/courseStore';
import { computed, onBeforeMount, onBeforeUnmount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, ref, toRef, toRefs, unref, watchEffect } from 'vue';

interface Props {
data: ICourse
}
const {data} = defineProps<Props>();
</script>

<template>
<div class="wrapper" ref="wrapperRef">
    <div class="card">
        <h3>{{data.name}}</h3>
        <p>Price: {{data.price}}</p>
    </div>
</div>
<br />
</template>

<style scoped>
</style>
