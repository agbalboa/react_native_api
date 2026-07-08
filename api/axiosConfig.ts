import axios from 'axios';
import { Alert } from 'react-native';


const myIP = '10.0.215.157';
const PORT = 3000;
const baseURL = `http://${myIP}:${PORT}`;

// axios create
const api = axios.create({
    baseURL: baseURL,
    timeout: 8000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

api.interceptors.response.use(
    (response: any) => response,
    (error: any) => {
        if (!error.response) {
            Alert.alert(
                'Network Error',
                'Can\'t connect to the server. Please check your network connection or ensure the server is running.'
            );
        }
        return Promise.reject(error);
    }
);

export default api;