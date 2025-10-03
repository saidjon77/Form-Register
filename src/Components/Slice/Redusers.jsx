import { createSlice } from "@reduxjs/toolkit";
import { removeToken, setToken } from "../../Helpers/Persisten_storage";

const ReducerSlice = createSlice({
  name: "User",
  initialState: {
    isloading: false,
    error: null,
    loggedIn: false,
    user: null,
  },

  reducers: {
    userSignStart: (state) => {
      state.isloading = true;
    },
    userSignSuccess: (state, action) => {
      state.isloading = false;
      state.loggedIn = true;
      state.user = action.payload;
      console.log(action.payload);
      setToken("token", action.payload.token);
      state.error = null;
    },
    userSignError: (state, action) => {
      state.isloading = false;
      state.error = action.payload;
    },
    userLogout: (state) => {
      state.loggedIn = false;
      state.user = null;
      removeToken("token");
    },
  },
});

export const { userSignStart, userSignSuccess, userSignError, userLogout } =
  ReducerSlice.actions;
export default ReducerSlice.reducer;
