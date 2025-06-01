import CreateClinicView from '@/views/clinc/CreateClinicView.vue'
import ClinicListAdminView from '@/views/clinc/ClinicListAdminView.vue'
import UpdateClinicView from "@/views/clinc/UpdateClinicView.vue";
import ClinicDoctorsView from "@/views/clinc/ClinicDoctorsView.vue";

export default [
    {
        path: '/clinic/create',
        name: 'create-clinic',
        component: CreateClinicView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    },
    {
        path: '/clinic/list',
        name: 'clinic-list-admin',
        component: ClinicListAdminView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    },
    {
        path: '/clinic/update/:id',
        name: 'update-clinic',
        component: UpdateClinicView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    },
    {
        path: '/clinic/:id/doctors',
        name: 'clinic-doctors',
        component: ClinicDoctorsView,
        meta: {
            requiresAuth: true
        }
    }

]
