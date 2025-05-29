import CreateSpecialityView from "@/views/speciality/CreateSpecialityView.vue";

export default [
    {
        path: '/specialty/create',
        name: 'create-specialty',
        component: CreateSpecialityView,
        meta: {
            requiresAuth: true,
            requiresAdmin: true
        }
    }
]
