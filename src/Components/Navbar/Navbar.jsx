import React from "react";
import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userLogout } from "../Slice/Redusers";

const Navbar = () => {
  const { loggedIn, user } = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function Logout() {
    dispatch(userLogout());
    navigate("/");
  }

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h1>
          <NavLink to={"/"}>Logo</NavLink>
        </h1>
      </div>
      {loggedIn ? (
        <div className="button-name">
          <h2 className="h1">
            <NavLink to={"/profile"}>{user.username.slice(0, 1)}</NavLink>
          </h2>
          <button className="logout" onClick={() => Logout()}>
            Logout
          </button>
        </div>
      ) : (
        <div className="navbar-right">
          <NavLink to={"/register"}>Register</NavLink>
          <NavLink to={"/login"}>Login</NavLink>
        </div>
      )}
    </div>
  );
};

export default Navbar;
