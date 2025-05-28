import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/auth/LoginView.vue'
import SignupView from '@/views/auth/SignupView.vue'
import { useAuthStore } from '@/stores/auth'
<<<<<<< HEAD
import ForgotPasswordView from "@/views/auth/ForgotPasswordView.vue";
=======
import ClinicView from "@/views/clinc/ClinicView.vue";
import AppointmentView from "@/views/appointment/AppointmentView.vue";
import ProfileView from "@/views/profile/ProfileView.vue";
>>>>>>> 3a0cfbcc74a3bae6192eebdab87bf4d7145286bf

const routes = [
    {
        path: '/auth/login',
        name: 'login',
        component: LoginView,
        meta: {
            requiresAuth: false,
        }
    },
    {
        path: '/auth/signup',
        name: 'signup',
        component: SignupView,
        meta: {
            requiresAuth: false,
        }
    },
    {
        path: '/auth/forgot-password',
        name: 'forgot-password',
        component: ForgotPasswordView,
        meta: { requiresAuth: false }
    },
    {
        path: '/',
        name: 'home',
        component: HomeView,
        meta: {
            requiresAuth: true,
        }
    },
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
