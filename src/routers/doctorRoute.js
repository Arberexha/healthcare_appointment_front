import CreateDoctorView from '@/views/doctor/CreateDoctorView.vue'

export default [
    {
        path: '/doctor/create',
        name: 'create-doctor',
        component: CreateDoctorView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    }
]
