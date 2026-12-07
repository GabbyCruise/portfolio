import 'primevue/resources/primevue.min.css';
import 'primeicons/primeicons.css';
import PrimeVue from 'primevue/config';
import { createApp } from 'vue'
import { createPinia } from 'pinia';
import Toast from 'primevue/toast';
import Button from 'primevue/button';
import Badge from 'primevue/badge';
import BadgeDirective from 'primevue/badgedirective';
import ToastService from 'primevue/toastservice';
import InputText from 'primevue/inputtext';
import Message from 'primevue/message';
import Dialog from 'primevue/dialog';
import Calendar from 'primevue/calendar';
import Avatar from 'primevue/avatar';


import App from './App.vue'
import router from './router'

import './assets/main.css'

import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(AOS.init({
    duration: 1200,
}));

app.use(PrimeVue);
app.use(ToastService);

app.directive('badge', BadgeDirective);

app.component('Badge', Badge);
app.component('Toast', Toast);
app.component('InputText', InputText);
app.component('Calendar', Calendar);
app.component('Message', Message);
app.component('Button', Button);
app.component('Dialog', Dialog);

app.mount('#app')