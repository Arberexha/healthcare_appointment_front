import CreateSpecialityView from "@/views/speciality/CreateSpecialityView.vue";
import UpdateSpecialityView from "@/views/speciality/UpdateSpecialityView.vue";
import SpecialtyListView from "@/views/speciality/SpecialtyListView.vue";

export default [
    {
        path: '/specialty/create',
        name: 'create-specialty',
        component: CreateSpecialityView,
        meta: {
            requiresAuth: true,
            roles: ['ADMIN']
        }
    },
    {
        path: '/specialty/list',
        name: 'specialty-list-admin',
        component: SpecialtyListView,
        meta: {
            requiresAuth: true,
            roles: ['ADMIN']
        }
    },
    {
        path: '/specialty/update/:id',
        name: 'update-specialty',
        component: UpdateSpecialityView,
        meta: {
            requiresAuth: true,
            roles: ['ADMIN']
        }
    }

]
