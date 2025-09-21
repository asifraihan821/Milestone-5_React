import axios from 'axios';

const apiClient = axios.create({
    baseURL: "https://django-rest-framework-eosin.vercel.app/api/v1/auth/",
});

export default apiClient;