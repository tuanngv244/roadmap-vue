import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { VueQueryPlugin, QueryClient, QueryCache } from "@tanstack/vue-query";

export const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (error) => {
            console.error("Query Error:", error);
        },
    }),
});

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(VueQueryPlugin, { queryClient })

app.mount('#app')
