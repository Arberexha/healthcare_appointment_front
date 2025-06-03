import ActivityView from "@/views/activity/ActivityView.vue";

export default[
{
    path: '/activity',
        name: 'activity',
    component: ActivityView,
    meta: { requiresAuth: true }
}
]
