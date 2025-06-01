import ReceptionistDashboardView from '@/views/receptionist/ReceptionistDashboardView.vue'
import CreateDoctorView from '@/views/doctor/CreateDoctorView.vue'
import CreateReceptionistView from "@/views/receptionist/CreateReceptionistView.vue";

export default [
    {
        path: '/receptionist-dashboard',
        name: 'receptionist-dashboard',
        component: ReceptionistDashboardView,
        meta: {
            requiresAuth: true,
            roles: ['RECEPTIONIST']
        }
    },
    {
        path: '/receptionist/doctor/create',
        name: 'create-doctor-receptionist',
        component: CreateDoctorView,
        meta: {
            requiresAuth: true,
            roles: ['RECEPTIONIST']
        }
    },
    {
        path: '/receptionist/create',
        name: 'create-receptionist',
        component: CreateReceptionistView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    },
]
