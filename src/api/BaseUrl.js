import axios from 'axios';
const baseURL = 'https://flyzone.ai/';
const AppInstance = axios.create({
  baseURL,
});
AppInstance.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("token");
    config.headers["accept"] = "application/json";
    const accessToken = JSON.parse(token);
    if (accessToken) {
        if (config.headers) config.headers.token = accessToken;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
AppInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);
export default AppInstance;
