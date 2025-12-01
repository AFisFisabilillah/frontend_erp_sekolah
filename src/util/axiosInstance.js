import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout:100000,
    headers: {
        "Accept": "application/json",
    },
})

export default axiosInstance;