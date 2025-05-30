import CreateDoctorView from '@/views/doctor/CreateDoctorView.vue'
import DoctorListAdminView from "@/views/doctor/DoctorListAdminView.vue";
import UpdateClinicView from "@/views/clinc/UpdateClinicView.vue";
import UpdateDoctorView from "@/views/doctor/UpdateDoctorView.vue";
import DoctorDashboard from "@/views/doctor/DoctorDashboard.vue";
import { ROLES } from "@/stores/useAdministration.js";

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
        path: '/doctor/list',
        name: 'doctor-list-admin',
        component: DoctorListAdminView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    },
    {
        path: '/doctor/update/:id',
        name: 'update-doctor',
        component: UpdateDoctorView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    },
    {
        path: '/doctor-dashboard',
        name: 'doctor-dashboard',
        component: DoctorDashboard,
        meta: {
            requiresAuth: true,
            roles: [ROLES.DOCTOR, ROLES.ADMIN]
        }
    }
]
