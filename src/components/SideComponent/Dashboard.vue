<template>
    <div>

        <main role="main">

            <section class="panel important">
                <div>
                    <div class="row">
                        <div class="col-lg-6 col-lg-offset-3">
                            <div class="text-center">
                                <h1>Welcome {{user}}</h1>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6">
                            <Clock :size="400" timeFormat="24hour" hourFormat="standard" />
                        </div>
                        <div class="col-lg-6">
                            <p>What do you have for us today????</p>
                            <p>You are incharge </p>
                            <div class="loader">
                                <div class="bar bar1"></div>
                                <div class="bar bar2"></div>
                                <div class="bar bar3"></div>
                                <div class="bar bar4"></div>
                                <div class="bar bar5"></div>
                                <div class="bar bar6"></div>
                                <div class="bar bar7"></div>
                                <div class="bar bar8"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>

    </div>
</template>


<script>

import Clock from "./Clock.vue";
import Auth from '../../service/isLoggedIn'

export default {
    name: "App",
    components: {
        Clock,
    },

    data() {

        return {
            user: localStorage.getItem('user'),
        };

    },

    mounted(){
        Auth.isLoggedIn();
        this.user = JSON.parse(this.user).data.username;
    },
};
</script>

<style>
@import '@/components/SideComponent/Dashboard.css';
</style>