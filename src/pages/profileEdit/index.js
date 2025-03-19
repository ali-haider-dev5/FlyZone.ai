import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { UserAvatar } from "../../components/userAvater";
import "../../assets/css/profile.css";
import Line from "../../assets/images/line.png";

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

  const [loading, setLoading] = useState(false);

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

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    if (data.newPassword && !data.oldPassword) {
      alert("Please enter your old password to update the password.");
      return;
    }

    const updatedUser = { ...user, ...data };
    delete updatedUser.oldPassword;
    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profile updated successfully!");
  };

  return (
    <div className="container layout-space">
      <section className="register-section ">
        <h1 className="text-center leaderboard-h1">Profile <span>Update</span></h1>
        <div className="text-center">
        <img className="responsive-line" src={Line} alt="line" />

        </div>
        <section className="form-section">
          <div className="form-container bg-white">
          <div className="w-full d-flex justify-content-center" style={{marginTop : '-70px'}}>
                <UserAvatar name={user.name} size={100}  />
              </div>
              
            <form className="form-c mt-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="row">
                {/* Name Field */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">First Name*</label>
                    <input type="text" className="form-control" {...register("firstName", { required: "First name is required" })} />
                    {errors.firstName && <span className="text-danger font-12">{errors.firstName.message}</span>}
                  </div>
                </div>

                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Last Name*</label>
                    <input type="text" className="form-control" {...register("lastName", { required: "Last name is required" })} />
                    {errors.lastName && <span className="text-danger font-12">{errors.lastName.message}</span>}
                  </div>
                </div>

                {/* Email Field */}
                <div className="col-md-12">
                  <div className="mb-3">
                    <label className="form-label">Email*</label>
                    <input type="email" className="form-control" {...register("email", { required: "Email is required" })} />
                    {errors.email && <span className="text-danger font-12">{errors.email.message}</span>}
                  </div>
                </div>

                {/* Address */}
                <div className="col-md-12">
                  <div className="mb-3">
                    <label className="form-label">Address</label>
                    <input type="text" className="form-control" {...register("address")} />
                  </div>
                </div>

                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">City</label>
                    <input type="text" className="form-control" {...register("city")} />
                  </div>
                </div>

                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">State</label>
                    <input type="text" className="form-control" {...register("state")} />
                  </div>
                </div>

                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Zip</label>
                    <input type="text" className="form-control" {...register("zip")} />
                  </div>
                </div>

                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input type="number" className="form-control" {...register("phone")} />
                  </div>
                </div>

                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Boat Name</label>
                    <input type="text" className="form-control" {...register("boatName")} />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="container">
                  <div className="get-service space-remove">
                    <button className="service-btn" type="submit" disabled={loading}>
                      {loading ? "Loading...." : "Update Profile"}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </section>
      </section>
    </div>
  );
}
