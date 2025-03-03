import React, { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";

import { ToastContainer, toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import { convertToFormData } from "../../utils/helpers";
import { useRegisterUserMutation } from "../../features/user/api";

import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import { StarImages } from "../../utils/common";


import FlyZoneWhiteLogo from "../../assets/images/flyzone-white.svg";
import { getValidationSchema } from "../../utils/validationSchema";

import "react-toastify/dist/ReactToastify.css";
import "../../assets/css/login.css";


export default function Register() {
  const schema = getValidationSchema("register");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const [createUser, { isLoading }] = useRegisterUserMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const formData = convertToFormData(data);
      const response = await createUser(formData).unwrap();
      if (response.success) {
        toast.success(response?.messages[0]);
        console.log(response);
        setTimeout(() => {
          navigate("/verify/otp", { state: { userId: response?.data?.id } });
        }, 1000);
      } else {
        toast.error(response?.messages[0]);
      }
    } catch (error) {
      toast.error(error?.message || "Something went wrong");
    }
  };

  return (
    <>
      <MiniNavbar />
      <MainNavbar />
      <ToastContainer />
      <div className="login-page d-flex justify-content-center align-items-center">
        <div className="container d-flex gap-5 flex-column flex-lg-row">
          <div className="login-left">
            <img src={FlyZoneWhiteLogo} alt="fly zone logo" className="flyzone-login-img" />
            <h1 className="mt-3">Setting New Standards in Sports and Entertainment with AI-Driven Experiences</h1>
            <p className="mt-3 form-para">
              Flyzone specializes in delivering IT solutions tailored to the unique needs of the sports and entertainment industry. Our AI-driven solutions enable businesses to improve audience engagement, streamline operations, and strengthen security.
            </p>
          </div>
          <div className="login-right">
            <div className="login-wrapper">
              <form onSubmit={handleSubmit(onSubmit)}>
                <h1 className="mb-4 text-center fw-bold">Sign Up</h1>

                {/* Full Name */}
                <label>Full Name</label>
                <input type="text" className={`login-input ${errors.name ? "input-error" : ""}`} {...register("name")} />
                {errors.name && <span className="error-text">{errors.name.message}</span>}

                {/* Email */}
                <div>
                  <label className="mt-3">Email</label>
                  <input type="email" className={`login-input ${errors.email ? "input-error" : ""}`} {...register("email")} />
                  {errors.email && <span className="error-text">{errors.email.message}</span>}
                </div>


                {/* Password */}
                <div className="password-container">
                  <label className="mt-3">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`login-input ${errors.password ? "input-error" : ""}`}
                    {...register("password")}
                  />
                  <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {errors.password && <span className="error-text">{errors.password.message}</span>}

                {/* Confirm Password */}
                <div className="password-container">
                  <label className="mt-3">Confirm Password</label>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className={`login-input ${errors.confirmPassword ? "input-error" : ""}`}
                    {...register("password_confirmation")}
                  />
                  <span className="eye-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {errors.confirmPassword && <span className="error-text">{errors.confirmPassword.message}</span>}

                {/* Terms & Conditions */}
                <div className="mt-3 d-flex align-items-center gap-1">
                  <input type="checkbox" id="terms" className="checkbox-large" {...register("terms", { required: true })} />
                  <label htmlFor="terms" className="text-muted">By submitting, I agree to the Terms & Conditions</label>
                </div>
                {errors.terms && <span className="error-text">You must agree to the terms</span>}

                <hr />

                {/* Already have an account? */}
                <div className="text-center form-para text-muted mt-4">
                  Already have an account?
                  <Link to="/login" className="text-decoration-none fw-bold"> Log In here</Link>
                </div>

                {/* Submit Button */}
                <div className="text-center mt-4">
                  <button className="login-btn" type="submit" disabled={isLoading}>
                    {isLoading ? <>
                      <div class="spinner-border text-light" role="status">
                      </div>
                    </> : "Sign Up"}
                  </button>
                </div>
              </form>
            </div>

            {/* Star Motion Animation */}
            {StarImages.map((image, index) => (
              <motion.img
                key={index}
                src={image.src}
                alt="Get Started Button Arrow"
                className={image.className}
                animate={{ x: ["0px", "10px", "0px"] }}
                transition={{ repeat: Infinity, repeatType: "loop", duration: 2, ease: "easeInOut" }}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
