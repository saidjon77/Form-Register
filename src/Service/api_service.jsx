import axios from "axios";
import { getToken } from "../Helpers/Persisten_storage";

axios.defaults.baseURL = "http://localhost:3000/api";

axios.interceptors.request.use((config) => {
    let token = getToken("token");
    let authorization = token ? `Token ${token}` : "";
    config.headers.Authorization = authorization
    return config
    
});

export default axios;
