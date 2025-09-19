import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'http://localhost:8080/api/v1',
});

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        if (
            (error.response?.status === 403 || error.response?.status === 401) &&
            !!!originalRequest._retry && localStorage.getItem('accessToken')
        ) {
            originalRequest._retry = true;
            try {
                // const res = await axiosInstance.put('/customer/refresh', {
                //   refreshToken: tokenMethod.get()?.refreshToken,
                // });
                // const { token: accessToken, refreshToken } = res.data.data || {};

                // tokenMethod.set({
                //   accessToken,
                //   refreshToken,
                // });

                // originalRequest.headers.Authorization = `Bearer ${accessToken}`;

                return axiosInstance(originalRequest);
            } catch (error) {
                localStorage.removeItem('accessToken');
            }
        }

        return Promise.reject(error?.response);
    },
);

axiosInstance.interceptors.request.use(
    (config) => {
        config.headers.Authorization = `Bearer ${localStorage.getItem('accessToken')}`;
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

export default axiosInstance;