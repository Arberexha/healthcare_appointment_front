// src/services/reviewService.js
import client from '@/helpers/client'

const ReviewService = {
    async submit(review) {
        const res = await client.post('/reviews', review)
        return res.data
    }
}

export default ReviewService
