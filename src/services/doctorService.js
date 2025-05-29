import client from '@/helpers/client.js'

export default {
    createDoctor(data) {
        return client.post('/doctors', data).then(res => res.data)
    },
    getAllDoctors() {
        return client.get('/doctors').then(res => res.data)
    },
    // other methods as needed
}
