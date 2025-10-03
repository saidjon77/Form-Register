import React from "react";
import { useSelector } from "react-redux";

const Profile = () => {
  const { user } = useSelector((state) => state);
  console.log(user);

  return (
    <div className="profile">
      <div className="profile_info">
        <h1>Your Profile</h1>
        <h3>Username: {user?.username}</h3>
        <h3>Email: {user?.email}</h3>
        <h3>Date: {user?.createdAt.slice(0, 10)}</h3>
      </div>
    </div>
  );
};

export default Profile;
