import axios from 'axios';

export default axios.create({
    baseURL: "https://phimart-sigma.vercel.app/api/v1/",
});