import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { UserAvatar } from "../../components/userAvater";
import Line from "../../assets/images/line.png";
import { useSelector, useDispatch } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import { setUser } from "../../features/user/userSlice";
import { useUpdateRegisterUserMutation } from "../../features/registerMeatFish/api";
import { convertToFormData } from "../../utils/helpers";
import "../../assets/css/profile.css";

export default function ProfileEdit() {
  const navigate = useNavigate();
  const userData = useSelector((state) => state.user?.user);
  const [UpdateRegisterUser] = useUpdateRegisterUserMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (userData) {
      reset({
        name: userData?.name || "",
        last_name: userData?.last_name || "",
        email: userData?.email || "",
        address: userData?.address || "",
        city: userData?.city || "",
        state: userData?.state || "",
        zip: userData?.zip || "",
        phone: userData?.phone || "",
        boat_name: userData?.boat_name || "",
      });
    }
  }, [userData, reset]);

  const onSubmit = async (data) => {
    const formData = convertToFormData(data);
    try {
      setLoading(true);
      const response = await UpdateRegisterUser(formData);
      if (response.data.success) {
        localStorage.setItem("user", JSON.stringify(response?.data?.data));
        dispatch(setUser({ user: response?.data?.data }));
        toast.success("Profile updated successfully!");
        setLoading(false);
        setTimeout(() => {
          navigate("/profile/detail");
        }, 2000);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  return (
    <div className="container layout-space">
      <section className="register-section">
        <h1 className="text-center leaderboard-h1">
          Profile <span>Update</span>
        </h1>
        <div className="text-center">
          <img className="responsive-line" src={Line} alt="line" />
        </div>
        <section className="form-section">
          <div className="form-container bg-white">
            <div
              className="w-full d-flex justify-content-center"
              style={{ marginTop: "-70px" }}
            >
              <UserAvatar name={userData?.name} size={100} />
            </div>

            <form className="form-c mt-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="row">
                {/* First Name */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">First Name*</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("name", {
                        required: "First name is required",
                      })}
                    />
                    {errors.name && (
                      <span className="text-danger font-12">
                        {errors.name.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Last Name */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Last Name*</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("last_name", {
                        required: "Last name is required",
                      })}
                    />
                    {errors.last_name && (
                      <span className="text-danger font-12">
                        {errors.last_name.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="col-md-12">
                  <div className="mb-3">
                    <label className="form-label">Email*</label>
                    <input
                      type="email"
                      className="form-control"
                      {...register("email", { required: "Email is required" })}
                      disabled
                    />
                    {errors.email && (
                      <span className="text-danger font-12">
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div className="col-md-12">
                  <div className="mb-3">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("address")}
                    />
                  </div>
                </div>

                {/* City */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("city")}
                    />
                  </div>
                </div>

                {/* State */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("state")}
                    />
                  </div>
                </div>

                {/* Zip Code */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Zip</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("zip")}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input
                      type="number"
                      className="form-control"
                      {...register("phone")}
                    />
                  </div>
                </div>

                {/* Boat Name */}
                <div className="col-md-6 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label">Boat Name</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("boat_name")}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="container">
                  <div className="get-service space-remove">
                    <button
                      className="service-btn"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? "Loading...." : "Update Profile"}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </section>
      </section>
      <ToastContainer />
    </div>
  );
}
