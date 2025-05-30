import CreateDoctorView from '@/views/doctor/CreateDoctorView.vue'
import DoctorDashboard from "@/views/doctor/DoctorDashboard.vue";
import {ROLES} from "@/stores/useAdministration.js";

export default [
    {
        path: '/doctor/create',
        name: 'create-doctor',
        component: CreateDoctorView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    },
    {
        path : '/doctor-dashboard',
        name : 'doctor-dashboard',
        component: DoctorDashboard,
        meta : {
            requiresAuth: true,
            roles : [ROLES.DOCTOR, ROLES.ADMIN]
        }
    }

]
