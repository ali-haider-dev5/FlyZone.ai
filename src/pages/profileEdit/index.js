import React, { useState, useEffect } from "react";
import { UserAvatar } from "../../components/userAvater";
import "../../assets/css/profile.css";

export default function ProfileEdit() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    oldPassword: "",
    newPassword: "",
    user_type: "",
    created_at: "",
    updated_at: "",
  });

  // Load user data from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser({
        ...storedUser,
        oldPassword: "", 
        newPassword: "",  
      });
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user.newPassword && !user.oldPassword) {
      alert("Please enter your old password to update the password.");
      return;
    }

    const updatedUser = { ...user };
    delete updatedUser.oldPassword; 
    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profile updated successfully!");
  };

  return (
    <div className="container layout-space">
      <div className="main-forum-detail p-5">
        <div className="d-flex flex-column justify-content-center text-center">
          <div className="w-full d-flex justify-content-center">
            <UserAvatar name={user.name} size={90} />
          </div>
          <h5 className="mt-2">{user.name || "Guest User"}</h5>
          <p>{user.email || "No Email Found"}</p>
        </div>
        <hr />

        {/* Profile Edit Form */}
        <form onSubmit={handleSubmit} className="profile-edit-form">
          <div className="row">
            <div className="col-md-6 form-group">
              <label className="mt-3">Name:</label>
              <input type="text" name="name" value={user.name} onChange={handleChange} className="form-control" />
            </div>

            <div className="col-md-6 form-group">
              <label className="mt-3">Email:</label>
              <input type="email" name="email" value={user.email} onChange={handleChange} className="form-control" />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 form-group">
              <label className="mt-3">Old Password:</label>
              <input type="password" name="oldPassword" value={user.oldPassword} onChange={handleChange} className="form-control" />
            </div>

            <div className="col-md-6 form-group">
              <label className="mt-3">New Password:</label>
              <input type="password" name="newPassword" value={user.newPassword} onChange={handleChange} className="form-control" />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 form-group">
              <label className="mt-3">Account Created At:</label>
              <input type="text" name="created_at" value={user.created_at} disabled className="form-control" />
            </div>

            <div className="col-md-6 form-group">
              <label className="mt-3">Last Updated At:</label>
              <input type="text" name="updated_at" value={user.updated_at} disabled className="form-control" />
            </div>
          </div>

          <button type="submit" className="btn bg-black mt-3 text-white">Save Changes</button>
        </form>

      </div>
    </div>
  );
}
