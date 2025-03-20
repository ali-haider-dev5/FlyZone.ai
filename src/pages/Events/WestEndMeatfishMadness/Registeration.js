import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Stepper, Step } from "react-form-stepper"; 
import { useSelector,useDispatch } from "react-redux";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import Line from "../../../assets/images/line.png";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import Detail_Form_Icon from "../../../assets/images/detail-form.png";
import Payment_Form_Icon from "../../../assets/images/payment_form.png";
import PaymentForm from "../../../components/PaymentForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { setUser } from "../../../features/user/userSlice";
import { useUpdateRegisterUserMutation } from '../../../features/registerMeatFish/api'
import { useGetEventDetailsMutation } from "../../../features/EventUploads/api";
import { convertToFormData } from "../../../utils/helpers";

const stripePromise = loadStripe(
  "pk_test_51QUrEfBZAGDpCST54w64nCWNe1mLcRN89XQw86WxDSIEXRfOVz1jfIVM5bklMLyMmuaUhcRcO21Vb08g6OcMeJBt00jGMnTbms"
);

const Registration = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const userInfo = useSelector((state) => state.user?.user); 
  const [loading, setLoading] = useState(false);
  const [eventId, setEventId] = useState(null);
  const dispatch =useDispatch();
  const [formStep, setFormStep] = useState(0);
  const [UpdateRegisterUser] = useUpdateRegisterUserMutation();

  const onSubmit = async (data) => {
    console.log(data,"data")
    setLoading(true);
    const formData = convertToFormData(data);
  
    if (!data) {
      console.error("Missing required data");
      setLoading(false);
      return;
    }

    try {
     
      const res = await UpdateRegisterUser(formData);
      if (res.data) {
        console.log(res.data?.data,"mjj")
        setLoading(false);
        toast.success(res.data.messages[0]);
        localStorage.setItem("user", JSON.stringify(res.data?.data));
        dispatch(setUser({ user: res?.data?.data }));
        setFormStep(1);
      
      }
    } catch (err) {
      console.error("API Error:", err);
    }
  };
  
  return (
    <div>
      <ToastContainer />
      <section className="register-section layout-space">
        <div className="content-center">
          <h1>Registration Form</h1>
          <img className="responsive-line" src={Line} alt="line" />
        </div>

        <section className="form-section">
          <div className="form-container">
          <Stepper activeStep={formStep} styleConfig={{
                activeBgColor: "#007bff",  // Active step background color
                completedBgColor: "rgb(6 54 107 / 46%)",  // Completed step background color
                inactiveBgColor: " #004086",  // Inactive step background color
                activeTextColor: "#ffffff",  // Active step text color
                completedTextColor: "#ffffff",  // Completed step text color
                inactiveTextColor: "#fff",
                fontWeight:600  // Inactive step text color
              }}>
              <Step completedBgColor="#00000" inactiveBgColor label="User Details" />
              <Step completedBgColor="#00000" label="Add Payment" />
            </Stepper>
            {formStep === 0 && (
              <form className="form-c" onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                  {/* Name Field */}
                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("name", {
                          required: "First name is required",
                        })}
                        value={userInfo?.name}
                        disabled={userInfo?.name}
                      />
                      {errors.name && (
                        <span className="text-danger font-12">
                          {errors.name.message}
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
                        {...register("last_name", {
                          required: "Last name is required",
                        })}
                        value={userInfo.last_name}
                        disabled={userInfo.last_name}
                      />
                      {errors.last_name && (
                        <span className="text-danger font-12">
                          {errors.last_name.message}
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
                        value={userInfo.email}
                        disabled={userInfo.email}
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
                        value={userInfo.address}
                        disabled={userInfo.address}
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
                        value={userInfo.city}
                        disabled={userInfo.city}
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
                        value={userInfo.state}
                        disabled={userInfo.state}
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
                        value={userInfo.zip}
                        disabled={userInfo.zip}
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
                        value={userInfo.phone}
                        disabled={userInfo.phone}
                      />
                      {errors.phone && (
                        <span className="text-danger font-12">
                          {errors.phone.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="col-md-12 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Boat Name</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("boat_name", {
                          required: "Boat name is required",
                        })}
                        value={userInfo.boat_name}
                        disabled={userInfo.boat_name}
                      />
                      {errors.boat_name && (
                        <span className="text-danger font-12">
                          {errors.boat_name.message}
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
                      >
                        {loading ? "Loading...." : "Register Now"}
                      </button>

                    </div>
                  </div>
                </div>
              </form>
            )}
            {formStep === 1 && (
              <div className="row">
                <Elements stripe={stripePromise}>
                  <PaymentForm />
                </Elements>
              </div>
            )}
          </div>
        </section>
      </section>

    </div>
  );
};

export default Registration;
