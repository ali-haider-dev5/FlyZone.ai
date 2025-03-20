import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

import { useVerifyOtpMutation } from "../../features/user/api";
import { convertToFormData } from "../../utils/helpers";

import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import { StarImages } from "../../utils/common";



import "../../assets/css/login.css";
import "react-toastify/dist/ReactToastify.css";


export default function VerifyOtp() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const location = useLocation();
  const navigate = useNavigate();
  const user_id = location.state?.userId;

  if (!user_id) {
    toast.error("User ID is missing. Please register again.");
    navigate("/register");
  }

  // Handle input change
  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  // Handle form submit
  const onSubmit = async (e) => {
    e.preventDefault();
    const finalOtp = otp.join("");

    if (finalOtp.length !== 4) {
      toast.error("OTP must be 4 digits");
      return;
    }

    try {
      const formData = convertToFormData({ user_id, otp: finalOtp });
      const response = await verifyOtp(formData).unwrap();

      if (response.success) {
        toast.success(response?.messages[0]);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        toast.error(response?.messages[0]);
      }
    } catch (error) {
      toast.error(error?.message || "Invalid OTP. Please try again.");
    }
  };

  return (
    <>
      <MiniNavbar />
      <MainNavbar />
      <ToastContainer />
      <div className="login-page d-flex justify-content-center align-items-center">
        <div className="login-right w-25">
          <div className="login-wrapper">
            <form onSubmit={onSubmit}>
              <h1 className="mb-4 text-center fw-bold">Verify OTP</h1>

              {/* OTP Boxes */}
              <div className="otp-container">
                {otp.map((value, index) => (
                  <input
                    key={index}
                    ref={inputRefs[index]}
                    type="text"
                    maxLength="1"
                    className="otp-box"
                    value={value}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                  />
                ))}
              </div>

              <div className="text-center mt-4">
                <button className="login-btn" type="submit" disabled={isLoading}>
                  {isLoading ? <>
                    <div class="spinner-border text-light" role="status">
                    </div>
                  </> : "Verify"}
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
      <Footer />
    </>
  );
}
