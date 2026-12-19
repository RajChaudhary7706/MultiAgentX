import api from "../utils/axios"

const createOrder = async (plan) => {
    try {
        const { data } = await api.post("/api/billing/create-order", plan)
        return data
    } catch (error) {
        console.log(error.response?.data || error)
        return null
    }
}

export default createOrder