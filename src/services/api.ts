import axios from "axios";
import { removeToken } from "../utils/auth";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            removeToken();
            window.location.href = "/";
        }
        return Promise.reject(error);
    }
)

export default api;