import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_DUMMYJSON_URL}`,
});

export default axiosInstance;
