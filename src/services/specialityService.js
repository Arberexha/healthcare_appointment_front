import client from '@/helpers/client.js'

export default {
    createSpecialty(data) {
        return client.post('/specialities', data) // ✅ match backend spelling
    },
    getAllSpecialties() {
        return client.get('/specialities').then(res => res.data) // ✅ match backend spelling
    },
    updateSpecialty(id, data) {
        return client.put(`/specialities/${id}`, data) // ✅ match backend spelling
    },
    deleteSpecialty(id) {
        return client.delete(`/specialities/${id}`) // ✅ match backend spelling
    },
    getSpecialtyById(id) {
        return client.get(`/specialities/${id}`) // ✅ match backend spelling
    }
}
