import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import Line from "../../../assets/images/line.png";
import Footer from "../../../components/Footer";
import MainNavbar from "../../../components/MainNavbar";
import MiniNavbar from "../../../components/MiniNavbar";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import Detail_Form_Icon from "../../../assets/images/detail-form.png";
import Payment_Form_Icon from "../../../assets/images/payment_form.png";
import PaymentForm from "../../../components/PaymentForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51QUrEfBZAGDpCST54w64nCWNe1mLcRN89XQw86WxDSIEXRfOVz1jfIVM5bklMLyMmuaUhcRcO21Vb08g6OcMeJBt00jGMnTbms"
);

const Registeration = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formStep, setFormStep] = useState(1);

  const onSubmit = async (data) => {
    setLoading(true);
    const formData = {
      ...data,
    };

    try {
      setFormStep(2);
      // const response = await axios.post(
      //   "https://flyzone.ai/flyzone_laravel/api/tournament/add",
      //   formData,
      //   {
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //   }
      // );
      // if (response.status === 200) {
      //   toast.success("Registration Successful!", { autoClose: 3000 });
      //   setTimeout(() => navigate("/"), 2000); // Delay navigation
      // } else {
      //   toast.error(response?.data?.message?.[0] || "Something went wrong.", {
      //     autoClose: 3000,
      //   });
      // }
    } catch (err) {
      toast.error("API Error: Unable to register.", { autoClose: 3000 });
      console.error("API Error:", err);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div>
      <ToastContainer />
      <div className="fixed-navbar">
        <MiniNavbar />
        <MainNavbar />
      </div>

      <section className="register-section layout-space">
        <div className="content-center">
          <h1>Registration Form</h1>
          <img className="responsive-line" src={Line} alt="line" />
        </div>

        <section className="form-section">
          <div className="form-container">
            <div className="multi-step-register">
              <ul id="progressbar">
                <li className={`${formStep === 1 && "active"}`} id="details">
                  <img src={Detail_Form_Icon} alt="" className="li_icon" />
                  <strong>Details</strong>
                </li>
                <li className={`${formStep === 2 && "active"}`} id="payment">
                  <img src={Payment_Form_Icon} alt="" className="li_icon" />
                  <strong>Payment</strong>
                </li>
              </ul>
            </div>
            {formStep === 1 && (
              <form className="form-c" onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                  {/* Name Field */}
                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">First Name*</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("firstName", {
                          required: "First name is required",
                        })}
                      />
                      {errors.firstName && (
                        <span className="text-danger font-12">
                          {errors.firstName.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Last Name*</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("lastName", {
                          required: "Last name is required",
                        })}
                      />
                      {errors.lastName && (
                        <span className="text-danger font-12">
                          {errors.lastName.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label ">Email*</label>
                      <input
                        type="email"
                        className="form-control"
                        {...register("email", {
                          required: "Email is required",
                        })}
                      />
                      {errors.email && (
                        <span className="text-danger font-12">
                          {errors.email.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Address</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("address", {
                          required: "Address is required",
                        })}
                      />
                      {errors.address && (
                        <span className="text-danger font-12">
                          {errors.address.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("city", { required: "City is required" })}
                      />
                      {errors.city && (
                        <span className="text-danger font-12">
                          {errors.city.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">State</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("state", {
                          required: "State is required",
                        })}
                      />
                      {errors.state && (
                        <span className="text-danger font-12">
                          {errors.state.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Zip</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("zip", { required: "Zip is required" })}
                      />
                      {errors.zip && (
                        <span className="text-danger font-12">
                          {errors.zip.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Phone</label>
                      <input
                        type="number"
                        className="form-control"
                        {...register("phone", {
                          required: "Phone is required",
                        })}
                      />
                      {errors.phone && (
                        <span className="text-danger font-12">
                          {errors.phone.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Boat Name</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("boatName", {
                          required: "Boat name is required",
                        })}
                      />
                      {errors.boatName && (
                        <span className="text-danger font-12">
                          {errors.boatName.message}
                        </span>
                      )}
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
                        {loading ? "Loading...." : "Register Now"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
            {formStep === 2 && (
              <div className="row">
                <Elements stripe={stripePromise}>
                  <PaymentForm />
                </Elements>
              </div>
            )}
          </div>
        </section>
      </section>

      <Footer />
    </div>
  );
};

export default Registeration;
