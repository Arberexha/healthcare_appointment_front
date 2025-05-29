import client from '@/helpers/client.js'

export default {
    createSpecialty(data) {
        return client.post('/specialities', data) // ✅ match backend spelling
    },
    getAllSpecialties() {
        return client.get('/specialities').then(res => res.data) // ✅ match backend spelling
    }
}
