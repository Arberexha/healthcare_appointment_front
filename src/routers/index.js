import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import ClinicView from "@/views/clinc/ClinicView.vue"
import AppointmentView from "@/views/appointment/AppointmentView.vue"
import ProfileView from "@/views/profile/ProfileView.vue"
import AdminDashboardView from "@/views/admin/AdminDashboardView.vue"
import NotFoundView from '@/views/NotFoundView.vue'

import authRoute from './authRoute'
import clinicRoute from './clinicRoute'
import specialtyRoute from './specialityRoute'
import doctorRoute from './doctorRoute'
import receptionistRoute from './receptionistRoute'

import { useAuthStore } from '@/stores/auth'
import AccessDenied from "@/views/Access-denied.vue";

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView,
        meta: {
            requiresAuth: true
        }
    },
    ...authRoute,
    ...clinicRoute,
    ...specialtyRoute,
    ...doctorRoute,
    ...receptionistRoute,
    {
        path: '/home',
        redirect: '/'
    },
    {
        path: '/clinic',
        name: 'clinic',
        component: ClinicView,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/appointment',
        name: 'appointment',
        component: AppointmentView,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/profile',
        name: 'profile',
        component: ProfileView,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/admin',
        name: 'admin',
        component: AdminDashboardView,
        meta: {
            requiresAuth: true,
            roles: ['ADMIN']
        }
    },
    {
        path: '/access-denied',
        name: 'access-denied',
        component: AccessDenied,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/:notFound(.*)*',
        name: 'not-found',
        component: NotFoundView,
        meta: {
            requiresAuth: true
        }
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

// Global route guard
router.beforeEach((to, from) => {
    const authStore = useAuthStore()
    const user = authStore.loggedInUser

    // Nëse rrota ka role të caktuara dhe përdoruesi nuk i ka ato role
    if (to.meta.roles && (!user || !to.meta.roles.includes(user.role))) {
        return {
            name: 'access-denied'
        }
    }

    // Nëse rrota kërkon autentikim dhe përdoruesi nuk është i kyçur
    if (to.meta.requiresAuth && !authStore.isLoggedIn) {
        return {
            name: 'login',
            query: { redirect: to.fullPath }
        }
    }

    // Nëse nuk kërkon autentikim por përdoruesi është i kyçur, ktheje në home
    if (!to.meta.requiresAuth && authStore.isLoggedIn) {
        return {
            name: 'home'
        }
    }
})

export default router
