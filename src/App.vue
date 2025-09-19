<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import Button from './components/Button.vue';
import axiosInstance from './utils/axiosInstance';
import { useCourseStore, type ICourse } from './stores/courseStore';
import { useQuery } from '@tanstack/vue-query';
import { queryClient } from './main';
import Card from './components/Card.vue';




// ----------------- BASIC ------------------ //
  const state = reactive({count: 1, name: 'Vue', list: [1, 2, 3]});
  const buttonRef = ref<InstanceType<typeof Button> | null>(null);

  const onIncrease = () => {
    state.count++;
  };
  const onReIncrease = (data:number) => {
    state.count += data;
  };
  const onDouble = ()=>{
    state.count = state.count * 2;
  }
    const onReIncreaseFromParent = () => {
  buttonRef.value?.onReIncrease()
  };
  const onReset = () => {
    state.count = 1;
  };
  const onLoadPage = ()=>{
    window.location.reload();
  }
  const onRemoveButton = () => {
    buttonRef.value?.wrapperRef?.remove();
  };
// ----------------- BASIC ------------------ //





// ----------------- ADVANCED ------------------ //
const formData = reactive({
  email: '',
  password: ''
});

// use Pinia store to fetch
const courseStore = useCourseStore();

const onSubmit = async ()=>{
  try{
   const res = await axiosInstance.post('/customer/login', formData);
   localStorage.setItem('accessToken', res.data?.data?.token);
   localStorage.setItem('refreshToken', res.data?.data?.refreshToken);
   courseStore.fetchCourses()
  }catch(er){
  }
}

const onRemoveToken = ()=>{
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  courseStore.resetCourses()
}

onMounted(async ()=>{
  await courseStore.fetchCourses();
})

// ----------------- ADVANCED ------------------ //



</script>

<template>
  <!-- <h1>You did it!</h1>
  <p>Count is: {{ state.count }}</p>
  <Button :name="state.name" :count="state.count" ref="buttonRef" @reIncrease="onReIncrease" :onDouble="onDouble" />
  <button @click="onIncrease">increase</button>
  <button @click="onReset">reset</button>
  <button @click="onLoadPage">load page</button>
  <button @click="onRemoveButton">remove button</button>
   <button @click="onReIncreaseFromParent">increase 5 from parent</button>
<hr /> -->
<h1>Authorize</h1>
<form action="" @submit.prevent="onSubmit">
  <div class="line">
    <label for="email">Email:</label>
    <input type="text" id="email" placeholder="email" v-model="formData.email" />
  </div>
    <div class="line">
    <label for="password">Password:</label>
    <input type="text" id="password" placeholder="password" v-model.trim="formData.password" />
  </div>
    <button type="submit">Submit</button>
    <button type="button" @click="onRemoveToken" >Remove Token</button>
</form>
<hr />
<h1>Courses</h1>

<ul>
  <li v-for="course in courseStore.courses" :key="course.id">
    <Card :data="course" />
  </li>

</ul>



</template>

<style scoped>
body{
  width: 100vw;
  height: 100vh;
  background-color: black;
}

form{
  padding: 1rem;
}
.line{
  display: flex;
}

label{
  width: 100px;
}
input {
  height: 28px;
  width: 250px;
border-radius: 6px;
padding: 0.25rem;
}
button{
  width: 120px;
  height: 32px;
  border-radius: 6px;
}

ul{
  li{
    color: white;
  }
}
</style>

