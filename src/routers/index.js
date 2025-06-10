import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import ClinicView from "@/views/clinc/ClinicView.vue"
import ProfileView from "@/views/profile/ProfileView.vue"
import AdminDashboardView from "@/views/admin/AdminDashboardView.vue"
import NotFoundView from '@/views/NotFoundView.vue'

import authRoute from './authRoute'
import clinicRoute from './clinicRoute'
import specialtyRoute from './specialityRoute'  // Shtova këtë linjë
import doctorRoute from './doctorRoute'
import receptionistRoute from './receptionistRoute'
import appointmentRoute from './appointmentRoute'

import { useAuthStore } from '@/stores/auth'
import notificationsRoute from "@/routers/notificationsRoute.js";
import AccessDenied from "@/views/Access-denied.vue"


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
    ...specialtyRoute,  // Shtova specialtyRoute këtu
    ...doctorRoute,
    ...receptionistRoute,
    ...appointmentRoute,
    ...notificationsRoute,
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

    // If route has role restrictions and user doesn't match
    if (to.meta.roles && (!user || !to.meta.roles.includes(user.role))) {
        return { name: 'access-denied' }
    }

    // If route requires auth but user is not logged in
    if (to.meta.requiresAuth && !authStore.isLoggedIn) {
        return {
            name: 'login',
            query: { redirect: to.fullPath }
        }
    }

    // Allow these public routes even if the user is logged in
    const allowWhenLoggedIn = ['forgot-password', 'reset-password']

    // Redirect logged-in users away from other public routes
    if (!to.meta.requiresAuth && authStore.isLoggedIn && !allowWhenLoggedIn.includes(to.name)) {
        return { name: 'home' }
    }

    // Default: allow navigation
    return true
})


export default router
