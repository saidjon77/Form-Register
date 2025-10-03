import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AuthService from "../Service/Auth";
import { useNavigate } from "react-router-dom";
import {
  userSignError,
  userSignStart,
  userSignSuccess,
} from "../Components/Slice/Redusers";
import Volidation from "../Components/Volidation/Volidation";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const { isloading } = useSelector((state) => state);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function handeleClick(e) {
    e.preventDefault();
    dispatch(userSignStart());

    const users = {
      email: email,
      password: password,
      username: username,
    };

    try {
      const responce = await AuthService.userRegister(users);
      dispatch(userSignSuccess(responce.data.user));
      navigate("/login");
    } catch (error) {
      dispatch(userSignError(error.response.data.errors));
    }
  }
  return (
    <div className="register">
      <form className="register-form" action="">
        <h1>Register</h1>
        <Volidation />
        <label htmlFor="username">Username</label>
        <input
          aria-autocomplete="off"
          onChange={(e) => setUsername(e.target.value)}
          className="username"
          type="text"
          placeholder="Enter your username"
          required
          id="username"
        />
        <label htmlFor="email">Email</label>
        <input
          aria-autocomplete="off"
          onChange={(e) => setEmail(e.target.value)}
          className="email"
          type="email"
          required
          placeholder="Enter your email"
          id="email"
        />
        <label htmlFor="password">Password</label>
        <input
          aria-autocomplete="off"
          onChange={(e) => setPassword(e.target.value)}
          className="password"
          type="password"
          placeholder="Enter your password"
          required
          id="password"
        />
        {/* <input className="checkbox" type="checkbox" /> */}
        <h6>
          Forgot your <span>password</span>?
        </h6>
        <button onClick={(e) => handeleClick(e)}>
          {isloading ? "Loading..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default Register;
