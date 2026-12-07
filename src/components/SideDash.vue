<template>
    <div>
        <header role="banner">
            <h1><img src="../assets/image/logo.svg" alt=""> <span>Gabby</span></h1>
            <ul class="utilities">
                <br>
                <li class="notify"> <a href=""> <i class="bi bi-bell"></i> </a> </li>
                <li class="profile-pix"> </li>
                <li class="users"><a href="#"><i class="bi bi-person"></i> My Account</a></li>
                <li @click="logout()" class="logout"><a href=""> <i class="bi bi-box-arrow-right"></i> Log Out</a></li>
            </ul>
        </header>

        <nav role='navigation'>
            <div class="nav-menu" v-bind:class="{ 'showmenu': isActive }">
                <ul class="main">
                    <li class="dash-active" @click="removeMenu">
                        <RouterLink to="/usr/dashboard"><i class="bi bi-speedometer2"></i>
                            Dashboard</RouterLink>
                    </li>
                    <li class="home-dash" @click="removeMenu">
                        <RouterLink to="/usr/home"><i class="bi bi-pencil"></i> Home</RouterLink>
                    </li>
                    <li class="about-dash" @click="removeMenu">
                        <RouterLink to="/usr/about"><i class="bi bi-person-circle"></i> About</RouterLink>
                    </li>
                    <li class="skill-dash" @click="removeMenu">
                        <RouterLink to="/usr/skill"><i class="bi bi-tools"></i> Skill</RouterLink>
                    </li>
                    <li class="experience-dash" @click="removeMenu">
                        <RouterLink to="/usr/experience"><i class="bi bi-puzzle"></i> Experience</RouterLink>
                    </li>
                    <li class="project-dash" @click="removeMenu">
                        <RouterLink to="/usr/project"><i class="pi pi-id-card"></i> Project</RouterLink>
                    </li>

                    <li class="project-dash" @click="removeMenu">
                        <RouterLink to="/usr/messages"> <i class="pi pi-envelope"></i> Messages</RouterLink>
                    </li>

                    <div class="nav-close" @click="removeMenu">
                        <i class="bi bi-x"></i>
                    </div>
                </ul>
            </div>
            <div class="nav-toggle" v-bind:class="{ 'showmenu': isActive }">
                <i class="bi bi-list" @click="showMenu"></i>
            </div>
        </nav>

        <RouterView />
    </div>
</template>

<script>
import AuthService from '../service/sendMe';
export default {

    mounted() {

    },
    data() {
        return {
            isActive: false,

        }
    },

    methods: {

        showMenu() {
            this.isActive = true;
        },

        async logout(){
            await AuthService.logout();
        },

        removeMenu() {
            this.isActive = false;
        },


    }

}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Redressed&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;1,200;1,300;1,400&display=swap');

/* header */
header[role="banner"] {
    background: #08020E;
    box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.15);
    opacity: 0.83;
}

header[role="banner"] h1 {
    padding: 1rem;
    font-family: 'Redressed';
    font-style: normal;
    font-weight: 400;
    font-size: 36.8554px;
    color: #F61872;
    line-height: 43px;
}

.utilities {
    display: flex;
    flex-direction: row;
    padding-top: 20px;
}

.utilities li a {
    padding: 0.7em;

}

.utilities li a {
    color: #FFFFFF;
    /* font-family: 'Poppins'; */
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 27px;
    margin-right: 20px;
}

.utilities a:hover {
    background: linear-gradient(125.04deg, #F61872 -44.25%, #622285 92.19%);
}

.utilities .notify {
    color: #FFFFFF;
}


/* header */


nav[role="navigation"] {
    background: #08020E;
    color: #ddd;
    opacity: 0.83;
    padding-top: 40px;
    /* icons */
}

nav[role="navigation"] li {
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    color: #FFFFFF;
}

nav[role="navigation"] li a {
    color: #FFFFFF;
    text-decoration: none;
    display: block;
    padding: 0.7em;
}

nav[role="navigation"] li a:hover {
    background: linear-gradient(125.04deg, #F61872 -44.25%, #622285 92.19%);
}

a.router-link-exact-active {
    background: linear-gradient(125.04deg, #F61872 -44.25%, #622285 92.19%);
    color: #FFFFFF !important;
}

/* typography */
a {
    text-decoration: none;
    color: inherit;
}


/* lists */
ul,
li {
    list-style-type: none;
    margin: 0;
    padding: 0;
}

.profile-pix {
    border: 5px solid #F61872;
    background: #F61872;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    margin-left: 5px;
    margin-right: 5px;
}

.nav-toggle,
.nav-close {
    position: absolute;
    color: #FFFFFF;
    font-size: 50px;
    top: 0.5rem;
    right: 0.7rem;
    cursor: pointer;
}


@media screen and (max-width: 767px) {
    .nav-menu {
        position: fixed;
        width: 100%;
        background: #170627;
        top: -150%;
        left: 0;
        color: #ff5b79;
        padding: 3.5rem 0;
        transition: 0.4s;
        z-index: 20;
        border-radius: 0 0 1.5rem 1.5rem;
    }
}


.nav-close {
    font-size: 1.8rem;
    position: absolute;
    top: 0.5rem;
    right: 0.7rem;
    cursor: pointer;
}

.nav-list {
    /* display: flex;
    flex-direction: column; */
    align-items: center;
    row-gap: 1.5rem;
}

.showmenu {
    top: 0;
}


@media screen and (min-width: 600px) {

    html,
    body {
        height: 100%;
    }

    header[role="banner"] {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 99;
        height: 75px;
    }

    header[role="banner"] .utilities {
        position: absolute;
        top: 0;
        right: 0;
        background: transparent;
        color: darkslategray;
        width: auto;
    }

    header[role="banner"] .utilities li {
        display: inline-block;
    }

    header[role="banner"] .utilities li a {
        padding: 0.5em 1em;
    }

    nav[role="navigation"] {
        position: fixed;
        width: 200px;
        top: 75px;
        bottom: 0px;
        left: 0px;
    }


}

@media screen and (min-width: 900px) {

    .nav-close,
    .nav-toggle {
        display: none;
    }


}
</style>