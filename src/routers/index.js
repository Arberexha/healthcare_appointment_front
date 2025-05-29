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
import doctorRoute from './doctorRoute' // ✅ import doctor route

import { useAuthStore } from '@/stores/auth'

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
    ...doctorRoute, // ✅ include doctor route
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
            requiresAdmin: true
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

    if (to.meta.requiresAuth && !authStore.isLoggedIn) {
        return {
            name: 'login',
            query: { redirect: to.fullPath }
        }
    }

    if (to.meta.requiresAdmin) {
        const user = authStore.loggedInUser
        if (!user || user.role !== 'ADMIN') {
            return { name: 'home' }
        }
    }

    if (!to.meta.requiresAuth && authStore.isLoggedIn) {
        return { name: 'home' }
    }
})

export default router
