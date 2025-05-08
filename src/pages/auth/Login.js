import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { yupResolver } from "@hookform/resolvers/yup";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useLoginUserMutation } from "../../features/user/api";
import { setUser } from "../../features/user/userSlice";
import { StarImages } from "../../utils/common";
import FlyZoneWhiteLogo from "../../assets/images/flyzone-white.svg";
import { getValidationSchema } from "../../utils/validationSchema";
import "react-toastify/dist/ReactToastify.css";
import "../../assets/css/login.css";
import { Helmet } from "react-helmet";
export default function Login() {
  const { t } = useTranslation();
  const location = useLocation();
  const schema = getValidationSchema("login");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const from = location.state?.from?.pathname || "/";
  const [createUser] = useLoginUserMutation();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const response = await createUser(data).unwrap();

      if (response.success) {
        const { user, token } = response;
        dispatch(setUser({ user, token }));
        localStorage.setItem("authToken", token);
        localStorage.setItem("user", JSON.stringify(user));
        toast.success("User is Login Successfully");

        setTimeout(() => {
          const redirectPath = localStorage.getItem("redirectPath") || "/";
          localStorage.removeItem("redirectPath");

          const isBurunuRegister = from === "/tournaments/burunu-Boma/register";

          if (user?.role === "admin") {
            if (isBurunuRegister) {
              navigate(from, { replace: true });
            } else {
              navigate("/admin-dashboard/registration");
            }
          } else {
            if (isBurunuRegister) {
              navigate(from, { replace: true });
            } else {
              navigate(redirectPath);
            }
          }
        }, 1000);
      } else {
        toast.error(response?.message);
      }
    } catch (error) {
      toast.error(error?.data?.message || "Failed to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Access Your Account Securely | FlyZone Login</title>
        <meta
          name="description"
          content="Reach out to FlyZone for tailored AI and IT solutions in sports and entertainment. Connect with our team to discuss your project needs and get expert support."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/contact-us" />
        <meta property="og:type" content="website" />
      </Helmet>
      <ToastContainer />
      <div className="login-page d-flex justify-content-center align-items-center ">
        <div className="container d-flex gap-5 flex-column flex-lg-row ">
          <div className="login-left">
            <Link to="/">
              <img
                src={FlyZoneWhiteLogo}
                alt="fly zone logo"
                className="flyzone-login-img"
              />
            </Link>
            <h1 className="mt-3">{t("aiDrivenExperienceAr.title")}</h1>
            <p className="mt-3 form-para">
              {t("aiDrivenExperienceAr.description")}
            </p>
          </div>
          <div className="login-right">
            <div className="login-wrapper">
              <form onSubmit={handleSubmit(onSubmit)}>
                <h1 className="mb-4 text-center fw-bold">
                  {" "}
                  {t("header.signin")}
                </h1>
                <label>{t("email")}</label>
                <input
                  type="text"
                  className={`login-input ${errors.email ? "input-error" : ""}`}
                  {...register("email")}
                />
                {errors.email && (
                  <span className="error-text">{errors.email.message}</span>
                )}
                <div className="password-container">
                  <label className="mt-3">{t("Password")}</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`login-input ${
                      errors.password ? "input-error" : ""
                    }`}
                    {...register("password")}
                  />
                  <span
                    className="eye-icon"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {errors.password && (
                  <span className="error-text">{errors.password.message}</span>
                )}
                <div className="mt-3 d-flex align-items-center gap-1">
                  <input
                    type="checkbox"
                    id="remember-me"
                    className="checkbox-large"
                  />
                  <label htmlFor="remember-me" className="text-muted">
                    {t("rememberMe")}
                  </label>
                </div>
                <hr />
                <div className="text-center form-para text-muted mt-4">
                  {t("dontHaveAccount")}
                  <Link to="/signup" className="text-decoration-none fw-bold">
                    {" "}
                    {t("signUpHere")}
                  </Link>
                </div>
                <div className="text-center mt-4">
                  <button
                    className="login-btn"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div
                          class="spinner-border text-light"
                          role="status"
                        ></div>
                      </>
                    ) : (
                      t("header.signin")
                    )}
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
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
