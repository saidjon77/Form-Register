import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AuthService from "../Service/Auth";
import { useNavigate } from "react-router-dom";
import { userSignError, userSignStart, userSignSuccess } from "../Components/Slice/Redusers";
import Volidation from "../Components/Volidation/Volidation";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {isloading } = useSelector((state) => state);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function handeleClick(e) {
    e.preventDefault();
    dispatch(userSignStart());

    const users = {
      email: email,
      password: password,
    };

    try {
      const responce = await AuthService.userLogin(users);
      dispatch(userSignSuccess(responce.data.user));
      navigate("/");
    } catch (error){
      dispatch(userSignError(error.response.data.errors));
    }
  }
  return (
    <div className="login">
      <form className="login-form" action="">
        <h1>Login</h1>
        <Volidation/>
        <label aria-autocomplete="off" htmlFor="email">Email</label>
        <input
          onChange={(e) => setEmail(e.target.value)}
          className="email"
          type="email"
          required
          placeholder="Enter your email"
          id="email"
        />
        <label aria-autocomplete="off" htmlFor="password">Password</label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          className="password"
          type="password"
          placeholder="Enter your password"
          required
          id="password"
        />
        <h6>
          Forgot your <span>password</span>?
        </h6>
        <button onClick={(e) => handeleClick(e)}>
          {isloading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
