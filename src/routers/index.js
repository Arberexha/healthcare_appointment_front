import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { useAuthStore } from '@/stores/auth'


import ClinicView from "@/views/clinc/ClinicView.vue";
import AppointmentView from "@/views/appointment/AppointmentView.vue";
import ProfileView from "@/views/profile/ProfileView.vue";
import authRoute from './authRoute';


const routes = [
  
    {
        path: '/',
        name: 'home',
        component: HomeView,
        meta: {
            requiresAuth: true,
        }
    },
    ...authRoute,
    {
        path: '/home',
        redirect: '/',
    },
    {
        path: '/clinic',
        name: 'clinic',
        component: ClinicView,
        meta: {
            requiresAuth: true,
        }
    },
    {
        path: '/appointment',
        name: 'appointment',
        component: AppointmentView,
        meta: {
            requiresAuth: true,
        }
    },
    {
        path: '/profile',
        name: 'profile',
        component: ProfileView,
        meta: {
            requiresAuth: true,
        }
    },
    {
        path: '/:notFound(.*)*',
        name: 'not-found',
        component: () => import('@/views/NotFoundView.vue'),
        meta: {
            requiresAuth: true,
        }
    },
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

// router.beforeEach((to, from) => {
//     const authStore = useAuthStore()
//     if (to.meta.requiresAuth && !authStore.isLoggedIn) {
//         return {
//             name: 'login',
//             query: { redirect: to.fullPath }
//         }
//     } else if (!to.meta.requiresAuth && authStore.isLoggedIn) {
//         return {
//             name: 'home'
//         }
//     }
// })

export default router
