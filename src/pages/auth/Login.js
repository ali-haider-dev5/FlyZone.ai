import React from "react";
import "../../assets/css/login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import Start1 from "../../assets/images/start-heo-img-1.png";
import Start2 from "../../assets/images/start-heo-img-2.png";
import { motion } from "framer-motion";
import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import FlyZoneWhiteLogo from '../../assets/images/flyzone-white.svg'
export default function Login() {
  return (
    <>
      <MiniNavbar />
      <MainNavbar />
      <ToastContainer />
      <div className="login-page d-flex justify-content-center align-items-center">
        <div className="container d-flex gap-5 flex-column flex-lg-row ">
          <div className="login-left">
            <img src={FlyZoneWhiteLogo} alt="fly zone logo" width={350} />
            <h1 className="mt-3">
              Setting New Standards
              in Sports and Entertainment with AI-Driven Experiences
            </h1>
            <p className="mt-3">
              Flyzone specializes in delivering IT solutions tailored to the unique needs of the sports and entertainment industry. Our AI-driven solutions enable businesses to improve audience engagement, streamline operations, and strengthen security
            </p>
          </div>
          <div className="login-right">
            <div className="login-wrapper ">
              <form  >
                <h1 className="mb-4 text-center fw-bold">Sign In</h1>
                <label>Email</label>
                <input
                  type="text"
                  name="email"
                />
                <label className="mt-3">Password</label>
                <input
                  type="password"
                  name="password"
                />
                <div className="mt-3">
                  <input type="checkbox" id="remember-me" />
                  <label htmlFor="remember-me">Remember me</label>
                </div>
                <hr></hr>
                <div className="text-center">
                  Don’t have an account?
                  <Link to="/">Sign Up here</Link>
                </div>
                <div className="text-center mt-3">
                  <button>
                    Sign In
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
