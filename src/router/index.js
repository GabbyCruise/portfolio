import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'
import Profile from '../components/Profile.vue'
import Login from '../components/Login.vue'
import SideDash from '../components/SideDash.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'profile',
      component: () => import('../components/Profile.vue')
    },
    {
      path: "/admin",
      name: 'login',
      component: () => import('../components/Login.vue')
    },
    {
      path: "/register",
      name: 'register',
      component: () => import('../components/Register.vue')
    },
    {
      path: '/usr/dashboard',
      name: 'sidedash',
      component: () => import('../components/SideDash.vue'),
      children: [
        {
          path: '',
          name: '/usr/dashboard',
          component: () => import('../components/SideComponent/Dashboard.vue')
        },
        {
          path: '/usr/home',
          name: 'home',
          component: () => import('../components/SideComponent/Home.vue')
        },
        {
          path: '/usr/about',
          name: 'about',
          component: () => import('../components/SideComponent/About.vue')
        },
        {
          path: '/usr/skill',
          name: 'skill',
          component: () => import('../components/SideComponent/Skill.vue')
        },
        {
          path: '/usr/experience',
          name: 'experience',
          component: () => import('../components/SideComponent/Experience.vue')
        },
        {
          path: '/usr/project',
          name: 'project',
          component: () => import('../components/SideComponent/Project.vue')
        },

        {
          path: '/usr/messages',
          name: 'messages',
          component: () => import('../components/SideComponent/Messages.vue')
        },
      ],
    },
  ]
})

export default router
