import client from '@/helpers/client'

const getUserNotifications = async (userId) => {
    const res = await client.get(`/notifications/user/${userId}`)
    return res.data
}

const markAsRead = async (id) => {
    await client.put(`/notifications/${id}/mark-as-read`)
}

export default {
    getUserNotifications,
    markAsRead,
}
