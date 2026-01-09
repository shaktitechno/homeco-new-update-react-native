import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import Toast from 'react-native-simple-toast';
import { resetHandler } from "routes/rootNavigation";
import config from "../config"

const serverUrl:string = config.baseUrl;
console.log("--serverUrl--",serverUrl)

const api = axios.create({
    baseURL: serverUrl,
    withCredentials: true,
})

api.interceptors.request.use(
    async (config) => {
        const u = await AsyncStorage.getItem('user');
      //  console.log("uu :", u);
        if (u) {
            config.headers.authorization = JSON.parse(u as string).token;
        }
        return config;
    },
    error => Promise.reject(error)
);

api.interceptors.response.use(
    (res) => {
        if (res.data.message) {
            // Toast.show(res.data.message, Toast.LONG);
        }
        return res;
    },
    async (err) => {
        if (err?.response) {
            
            if (err?.response?.status == 403) {
                await AsyncStorage.clear();
                resetHandler()
            }
            if (err?.response?.data?.message) {
                // Toast.show(err?.response?.data?.message, Toast.LONG);
            }
        } else {
            console.log("err", err)
        }
        
        return Promise.reject(err);
    }
);

export default api