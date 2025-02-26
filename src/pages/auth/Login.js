import React, { useState } from "react";
import { convertToFormData } from '../../utils/helpers'
import "../../assets/css/login.css";
import { ToastContainer, toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import Start1 from "../../assets/images/start-heo-img-1.png";
import Start2 from "../../assets/images/start-heo-img-2.png";
import { motion } from "framer-motion";
import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import { useForm } from "react-hook-form"
import FlyZoneWhiteLogo from '../../assets/images/flyzone-white.svg'
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useLoginUserMutation } from "../../features/user/api";
import { useDispatch } from "react-redux";
import { setUser } from "../../features/user/userSlice";
import { useNavigate } from "react-router-dom";
const schema = yup.object({
  email: yup.string().email("Invalid email format").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
}).required();

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) })
  const [createUser, { isLoading }] = useLoginUserMutation();
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const onSubmit = async (data) => {
    try {
      const formData = convertToFormData(data)
      const response = await createUser(formData).unwrap();
      if (response.success) {
        dispatch(setUser({ user: response?.data }));
        toast.success(response?.messages[0]);
        localStorage.setItem("authToken", response.access_token);
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
      else {
        toast.error(response?.messages[0]);
      }
    } catch (error) {
      toast.error(error)
    }
  };


  return (
    <>
      <MiniNavbar />
      <MainNavbar />
      <ToastContainer />
      <div className="login-page d-flex justify-content-center align-items-center">
        <div className="container d-flex gap-5 flex-column flex-lg-row ">
          <div className="login-left">
            <img src={FlyZoneWhiteLogo} alt="fly zone logo" className="flyzone-login-img" />
            <h1 className="mt-3">
              Setting New Standards
              in Sports and Entertainment with AI-Driven Experiences
            </h1>
            <p className="mt-3 form-para">
              Flyzone specializes in delivering IT solutions tailored to the unique needs of the sports and entertainment industry. Our AI-driven solutions enable businesses to improve audience engagement, streamline operations, and strengthen security
            </p>
          </div>
          <div className="login-right">
            <div className="login-wrapper">
              <form onSubmit={handleSubmit(onSubmit)}>
                <h1 className="mb-4 text-center fw-bold">Sign In</h1>
                <label>Email</label>
                <input
                  type="text"
                  className={`login-input ${errors.email ? "input-error" : ""}`}
                  {...register("email")}
                />
                {errors.email && <span className="error-text">{errors.email.message}</span>}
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
                <div className="mt-3 d-flex align-items-center gap-1">
                  <input type="checkbox" id="remember-me" className="checkbox-large" />
                  <label htmlFor="remember-me" className="text-muted">Remember me</label>
                </div>
                <hr />
                <div className="text-center form-para text-muted mt-4">
                  Don’t have an account?
                  <Link to="/register" className="text-decoration-none fw-bold"> Sign Up here</Link>
                </div>
                <div className="text-center mt-4">
                  <button className="login-btn" type="submit" disabled={isLoading}>
                    {isLoading ? <>
                      <div class="spinner-border text-light" role="status">
                      </div>
                    </> : "Sign In"}
                  </button>
                </div>
              </form>
            </div>
            <motion.img
              src={Start1}
              alt="Get Started Buttone Arrow"
              className="start-1"

              animate={{
                x: ["0px", "10px", "0px"],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 2,
                ease: "easeInOut",
              }}
            />
            <motion.img
              src={Start1}
              alt="Get Started Buttone Arrow"
              className="start-2"

              animate={{
                x: ["0px", "10px", "0px"],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 2,
                ease: "easeInOut",
              }}
            />
            <motion.img
              src={Start2}
              alt="Get Started Buttone Arrow"
              className="start-3"

              animate={{
                x: ["0px", "10px", "0px"],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 2,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
