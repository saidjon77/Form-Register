import axios from "../Service/api_service";

const AuthService = {
  userRegister: async (user) => {
    const data = await axios.post(`/users`, { user });
    return data;
  },
  userLogin: async (user) => {
    const data = await axios.post(`/users/login`, { user });
    return data;
  },
  getUser: async () => {
    const { data } = await axios.get(`/user`);
    return data;
  },
};

export default AuthService;
