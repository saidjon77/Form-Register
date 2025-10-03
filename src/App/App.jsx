import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import Home from "../Pages/Home";
import Navbar from "../Components/Navbar/Navbar";
import AuthService from "../Service/Auth";
import { useDispatch } from "react-redux";
import { userSignSuccess } from "../Components/Slice/Redusers";
import Profile from "../Components/Profile/Profile";

const App = () => {
  const dispatch = useDispatch();
  const getUser = async () => {
    try {
      const responce = await AuthService.getUser();
      dispatch(userSignSuccess(responce.user));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="container">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
