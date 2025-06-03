import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { u } from "framer-motion/client";
import { use } from "react";
import { useAllBoatQuery } from "../../../features/charterYourBoat/api";
import { InputWrapper } from "../../../pages/AdminPanel/Tournaments/AddEvent/style";
import { useForm } from "react-hook-form";
import ModalInformation from "./component/boatInformation";
import { Stepper, Step } from "react-form-stepper";
import { useSelector, useDispatch } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import ShipSelect from "../../../assets/images/ship-select.svg";
import Line from "../../../assets/images/line.png";
import "react-toastify/dist/ReactToastify.css";
import PaymentForm from "../../../components/PaymentForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { setUser } from "../../../features/user/userSlice";
import { selectUser } from "../../../features/user/userSlice";

import {
  useUpdateRegisterUserMutation,
} from "../../../features/registerMeatFish/api";
import { useGetAllAvailableBoatsMutation,useRegisterForTournamentMutation } from "../../../features/Registration/api.js";

const stripePromise = loadStripe(
  "pk_live_51QUApaLX0WQuQ4Sa64hLBwBGpGHLYu0LLdzkFs6K8aZYdnkyiNv6LCIFIjjfnauzIBqctAZKqCCyh7wjHG75QJcX00IWLxFAjH"
);
// const stripePromise = loadStripe(
//   "pk_test_51QUrEfBZAGDpCST54w64nCWNe1mLcRN89XQw86WxDSIEXRfOVz1jfIVM5bklMLyMmuaUhcRcO21Vb08g6OcMeJBt00jGMnTbms"
// );

const Registration = () => {
  const { id: event_id } = useParams();
  const [refetchTrigger, setRefetchTrigger] = useState(0);
  const [eventDetail, setEventDetail] = useState(null);
  const userInfo = useSelector((state) => state.user?.user);
  const [seeDetails, setSeeDetails] = useState(false);
  const [boatList, setBoatList] = useState([]);
  const [getData, setGetData] = useState(null);
  const [selectedPreference, setSelectedPreference] = useState(null);
  const [selectedCharterBoat, setSelectedCharterBoat] = useState(null);
  const [getAllAvailableBoats] = useGetAllAvailableBoatsMutation();
  const [boatId, setBoatId] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [formStep, setFormStep] = useState(() => {
    const savedStep = localStorage.getItem("formStep");
    return savedStep ? parseInt(savedStep, 10) : 0;
  });
  const [RegisterForTournament] = useRegisterForTournamentMutation();
  const [registeredActivities, setRegisteredActivities] = useState({
    heaviestFish: {
      level_one_500_heaviesct_fish: false,
      level_two_1000_heaviest_fish: false,
      level_three_1500_heaviest_fish_winner_take_all: false,
    },
    heaviestStringer: {
      level_one_500_heaviest_stringer: false,
      level_two_1000_heaviest_stringer: false,
      level_three_1000_heaviest_stringer_winner_take_all: false,
    },
    tunaDivision: {
      level_one_500_heaviest_tuna: false,
      level_two_1000_heaviest_tuna: false,
      level_three_2500_heaviest_tuna_winner_take_all: false,
      level_four_1000_heaviest_stringer_top_5: false,
    },
    meatFishDivision: {
      level_one_500_heaviest_dolphin: false,
      level_one_500_heaviest_wahoo: false,
    },
    bigFishDaily: {
      level_one_500_heaviest_daily_fish: false,
    },
  });
  const { user } = useSelector(selectUser);
  useEffect(() => {
    const getData = async () => {
      if (!event_id) return;
      try {
        setLoading(true);
        const response = await getAllAvailableBoats(event_id).unwrap();
        setBoatList(response.boatAvailabilityRequest);
      } catch (error) {
        console.error("Error fetching boats:", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    clearErrors,
  } = useForm({
    defaultValues: {
      firstName: userInfo?.firstName || "",
      lastName: userInfo?.lastName || "",
      boatName: userInfo?.boatName || "",
      email: userInfo?.email || "",
      address: userInfo?.address || "",
      city: userInfo?.city || "",
      state: userInfo?.state || "",
      zipCode: userInfo?.zipCode || "",
      phoneNo: userInfo?.phoneNo || "",
      ownBoat: false,
      boatType: "",
    },
  });

  const {
    data: allBoatData,
    refetch: refetchAllBoats,
    isLoading: isLoadingBoats,
    isError: isErrorBoats,
    error: errorBoats,
  } = useAllBoatQuery();

  const steps = ["User Details", "Boot Details", "Add Payment"];
  const [UpdateRegisterUser] = useUpdateRegisterUserMutation();


  const ownBoatSelected = watch("ownBoat");
  const boatTypeSelected = watch("boatType");

  useEffect(() => {
    if (ownBoatSelected) {
      setValue("boatType", "");
      clearErrors("boatType");
    }
  }, [ownBoatSelected, setValue, clearErrors]);

  useEffect(() => {
    if (boatTypeSelected && boatTypeSelected !== "") {
      if (ownBoatSelected) {
        setValue("ownBoat", false);
      }
    }
  }, [boatTypeSelected, ownBoatSelected, setValue]);

  const handleCheckboxChange = (category, key) => {
    setRegisteredActivities((prev) => ({
      ...prev,
      [getAllAvailableBoats]: {
        ...prev[category],
        [key]: !prev[category][key],
      },
    }));
  };

  useEffect(() => {
    localStorage.setItem("formStep", formStep);
  }, [formStep]);

  const onSubmit = async (data) => {
    console.log("Form Data:", data);
    if (!data) {
      toast.error("Form submission failed. Required data is missing.");
      return;
    }

    const submissionData = { ...data };
    if (data.ownBoat) {
      submissionData.boatType = null;
    }

    setLoading(true);
    try {
      // const res={
      //   id:userInfo?.id,
      //       body: submissionData,
      // }
      // console.log("Submission Data:", res);
      const res = await UpdateRegisterUser({
        userId: userInfo?.id,
        data: submissionData,
      });
      if (res?.data?.data) {
        localStorage.setItem("user", JSON.stringify(res.data.data));
        dispatch(setUser(res.data.data));
      }
      setFormStep((prevStep) => prevStep + 1);
    } catch (err) {
      console.error("Registration error:", err);
      toast.error(
        err?.data?.message ||
          "An error occurred while registering. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalAmount = (activities) => {
    let total = 1500;
    Object.values(activities).forEach((category) => {
      Object.entries(category).forEach(([key, value]) => {
        if (value) {
          const match = key.match(/(\d+)/);
          if (match) {
            total += parseInt(match[0], 10);
          }
        }
      });
    });
    return total;
  };

  const handleNextStep = async () => {
    const jsonData = {
      eventId: event_id,
      usesOwnBoat: selectedPreference === "own",
      boatId: selectedPreference === "charter" ? selectedCharterBoat : null,
    };
    setLoading(true);
    try {
      const res = await RegisterForTournament(jsonData);
      const total_amount = calculateTotalAmount(registeredActivities);
      if (res?.data) {
        localStorage.setItem("total_amount", total_amount.toString());
      }
      setFormStep((prevStep) => {
        const newStep = prevStep + 1;
        localStorage.setItem("formStep", newStep.toString());
        return newStep;
      });
    } catch (err) {
      toast.error(
        err?.data?.message ||
          "An error occurred while proceeding. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePreferenceChange = (preference) => {
    setSelectedPreference(preference);
    if (preference !== "charter") {
      setSelectedCharterBoat(null);
    }
    if (preference === "own") {
      console.log("User selected: Own Boat (OwnBoat: true)");
    }
  };

  const handleSelectCharterBoat = (boatId) => {
    setSelectedCharterBoat(boatId);
  };
  const handleBoat = () => {
    if (
      (selectedPreference === "own" && selectedCharterBoat !== null) ||
      (selectedPreference === "charter" && !selectedCharterBoat) ||
      selectedPreference === null
    ) {
      toast.error(
        "Invalid selection: Select either 'Own Boat' or choose a charter boat."
      );
      return;
    }
    setFormStep((prevStep) => prevStep + 1);
  };

  return (
    <div>
      <ToastContainer />
      <section className="layout-space register-section">
        <div className="content-center">
          <h1 className="text-center">Registration Form</h1>
          <img className="responsive-line" src={Line} alt="line" />
        </div>

        <section className="form-section">
          <div className="form-container">
            <Stepper activeStep={formStep}>
              {steps.map((label, index) => (
                <React.Fragment key={index}>
                  {" "}
                  <div className="d-flex flex-column align-items-center stepper-font-size">
                    <div
                      className={`rounded-full w-8 h-8 flex items-center justify-center step-stepper text-white ${
                        index === formStep
                          ? "active_step"
                          : index < formStep
                          ? "complete_step"
                          : "in_active"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={`mt-4 fw-bold step-label ${
                        index === formStep
                          ? "active_step_label"
                          : "complete_step_label"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`step-divider ${
                        index < formStep ? "divider-completed" : ""
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </Stepper>
            {formStep === 0 && (
              <form className="form-c" onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">First Name</label>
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

                  {/* Last Name */}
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
                  <div className="col-md-12 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Captain/Team Name (Or Boat Name if Own Boat)
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("boatName", {
                          required: "This field is required",
                        })}
                      />
                      {errors.boatName && (
                        <span className="text-danger font-12">
                          {errors.boatName.message}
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
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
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
                        {...register("address", {
                          required: "Address is required",
                        })}
                        // disabled={!!userInfo?.address}
                      />
                      {errors.address && ( // Corrected from errors?.address
                        <span className="text-danger font-12">
                          {errors.address.message}
                        </span>
                      )}
                    </div>
                  </div>
                  {/* City */}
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

                  {/* State */}
                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">State</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("state", {
                          required: "State is required",
                        })}
                        // defaultValue={userInfo?.state}
                        // disabled={!!userInfo?.state}
                      />
                      {errors.state && (
                        <span className="text-danger font-12">
                          {errors.state.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Zip */}
                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Zip</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("zipCode", {
                          // Corrected from zipCode
                          required: "Zip is required",
                        })}
                      />
                      {errors.zipCode && (
                        <span className="text-danger font-12">
                          {errors.zipCode.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="col-md-6 col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">Phone</label>
                      <input
                        className="form-control"
                        {...register("phoneNo", {
                          required: "Phone is required",
                        })}
                      />
                      {errors.phoneNo && (
                        <span className="text-danger font-12">
                          {errors.phoneNo.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="container">
                    <div className="get-service space-remove">
                      <button
                        className="service-btn"
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? "Loading...." : "Next"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
            {formStep === 1 && (
              <div className="boat-selector-container">
                <div className="preference-box">
                  <h2 className="preference-title">
                    Please select the boat preferences
                  </h2>

                  <div className="preference-options">
                    <div
                      className={`preference-option  ${
                        selectedPreference === "own" ? "selected-option" : ""
                      }`}
                      onClick={() => handlePreferenceChange("own")}
                    >
                      <div className="d-flex">
                        <input
                          type="radio"
                          id="ownBoat"
                          name="boatPreference"
                          className="preference-radio"
                          checked={selectedPreference === "own"}
                          onChange={() => handlePreferenceChange("own")}
                        />
                        <label htmlFor="ownBoat" className="preference-label">
                          I have my own Boat for a tournament
                        </label>
                      </div>
                    </div>

                    {/* Option 2: Charter Boat */}
                    <div
                      className={`preference-option ${
                        selectedPreference === "charter"
                          ? "selected-option"
                          : ""
                      }`}
                      onClick={() => handlePreferenceChange("charter")}
                    >
                      <div className="d-flex">
                        <input
                          type="radio"
                          id="charterBoat"
                          name="boatPreference"
                          className="preference-radio"
                          checked={selectedPreference === "charter"}
                          onChange={() => handlePreferenceChange("charter")}
                        />
                        <label
                          htmlFor="charterBoat"
                          className="preference-label"
                        >
                          I need to charter a Boat for a tournament
                        </label>
                      </div>
                      {selectedPreference === "charter" && (
                        <div className="charter-boats-box">
                          <p className="charter-info-text">
                            Here you can see the available boats to charter for
                            a tournament
                          </p>

                          <div className="boat-grid">
                            {boatList?.length > 0 ? (
                              boatList.map((boat) => (
                                <div
                                  key={boat.boatId}
                                  className={`boat-card ${
                                    selectedCharterBoat === boat.boatId
                                      ? "selected-card"
                                      : ""
                                  }`}
                                  onClick={() =>
                                    handleSelectCharterBoat(boat.boatId)
                                  }
                                >
                                  <img
                                    src={boat.images?.[0]}
                                    alt={boat.name || "Boat Image"}
                                    className="boat-image"
                                  />
                                  <div className="boat-details">
                                    <h3 className="boat-name">
                                      {boat.boatName}
                                    </h3>
                                    <p className="boat-price">${boat.price}</p>
                                    <p className="boat-description">
                                      {boat.comments}
                                    </p>
                                    <a
                                      onClick={() => {
                                        setBoatId(boat.boatId);
                                        setSeeDetails(true);
                                      }}
                                      className="boat-see-more"
                                    >
                                      See Details
                                    </a>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="no-boats-message text-center w-100">
                                <p>No boat available for this tournament.</p>
                              </div>
                            )}
                          </div>

                          {boatList?.length > 0 && seeDetails && (
                            <ModalInformation
                              show={seeDetails}
                              handleClose={() => setSeeDetails(false)}
                              eventDetail={boatList.find(
                                (boat) => boat.boatId === boatId
                              )}
                            />
                          )}
                        </div>
                      )}
                    </div>
                    <div className="continue-button-container">
                      <button
                        className="continue-button"
                        disabled={
                          selectedPreference === "charter" &&
                          !selectedCharterBoat
                        }
                        onClick={handleNextStep}
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                </div>

                {/* Conditionally render the boat selection grid */}
              </div>
            )}

            {/* {formStep === 2 && (
              <>
                <div className="rules-s-container mb-4">
                  <div className="rules-s-container">
                    <div className="rule-description">
                      <p>
                        <strong>Tournament Entry</strong>
                      </p>
                      <ul className="list-none">
                        <li>
                          <label className="mb-2 d-block">
                            <input type="checkbox" checked readOnly disabled />
                            Tournament registration Fee: <b>$1500</b> (Base
                            Entry)
                          </label>
                        </li>
                      </ul>
                    </div>
                    <div className="rule-description">
                      <p>
                        <strong>Heaviest Fish</strong>
                      </p>
                      <ul>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.heaviestFish
                                  .level_one_500_heaviesct_fish
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "heaviestFish",
                                  "level_one_500_heaviesct_fish"
                                )
                              }
                            />
                            $500 - Level 1 - Heaviest Fish (65/25/10 Split)
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.heaviestFish
                                  .level_two_1000_heaviest_fish
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "heaviestFish",
                                  "level_two_1000_heaviest_fish"
                                )
                              }
                            />
                            $1000 - Level 2 - Heaviest Fish (65/25/10 Split)
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.heaviestFish
                                  .level_three_1500_heaviest_fish_winner_take_all
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "heaviestFish",
                                  "level_three_1500_heaviest_fish_winner_take_all"
                                )
                              }
                            />
                            $1500 - Level 3 - Heaviest Fish Winner Take All
                          </label>
                        </li>
                      </ul>
                    </div>
                    <div className="rule-description">
                      <p>
                        <strong>Heaviest Stringer</strong>
                      </p>
                      <ul>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.heaviestStringer
                                  .level_one_500_heaviest_stringer
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "heaviestStringer",
                                  "level_one_500_heaviest_stringer"
                                )
                              }
                            />
                            $500 - Level 1 - Heaviest Stringer (65/25/10 Split)
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.heaviestStringer
                                  .level_two_1000_heaviest_stringer
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "heaviestStringer",
                                  "level_two_1000_heaviest_stringer"
                                )
                              }
                            />
                            $1000 - Level 2 - Heaviest Stringer (65/25/10 Split)
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.heaviestStringer
                                  .level_three_1000_heaviest_stringer_winner_take_all
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "heaviestStringer",
                                  "level_three_1000_heaviest_stringer_winner_take_all"
                                )
                              }
                            />
                            $1000 - Level 3 - Heaviest Stringer Winner Take All
                          </label>
                        </li>
                      </ul>
                    </div>

                    <div className="rule-description">
                      <p>
                        <strong>Tuna Division</strong>
                      </p>
                      <ul>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.tunaDivision
                                  .level_one_500_heaviest_tuna
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "tunaDivision",
                                  "level_one_500_heaviest_tuna"
                                )
                              }
                            />
                            $500 - Level 1 - Heaviest Tuna (65/25/10 Split)
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.tunaDivision
                                  .level_two_1000_heaviest_tuna
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "tunaDivision",
                                  "level_two_1000_heaviest_tuna"
                                )
                              }
                            />
                            $1000 - Level 2 - Heaviest Tuna (65/25/10 Split)
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.tunaDivision
                                  .level_three_2500_heaviest_tuna_winner_take_all
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "tunaDivision",
                                  "level_three_2500_heaviest_tuna_winner_take_all"
                                )
                              }
                            />
                            $2500 - Level 3 - Heaviest Tuna Winner Take All
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.tunaDivision
                                  .level_four_1000_heaviest_stringer_top_5
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "tunaDivision",
                                  "level_four_1000_heaviest_stringer_top_5"
                                )
                              }
                            />
                            $1000 - Level 4 - Heaviest Stringer - Select Up to 5
                            Qualifying Tuna (65/25/10 Split)
                          </label>
                        </li>
                      </ul>
                    </div>

                    <div className="rule-description">
                      <p>
                        <strong>Meatfish Division</strong>
                      </p>
                      <ul>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.meatFishDivision
                                  .level_one_500_heaviest_dolphin
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "meatFishDivision",
                                  "level_one_500_heaviest_dolphin"
                                )
                              }
                            />
                            $500 - Level 1 - Heaviest Dolphin (65/25/10 Split)
                          </label>
                        </li>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.meatFishDivision
                                  .level_one_500_heaviest_wahoo
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "meatFishDivision",
                                  "level_one_500_heaviest_wahoo"
                                )
                              }
                            />
                            $500 - Level 1 - Heaviest Wahoo (65/25/10 Split)
                          </label>
                        </li>
                      </ul>
                    </div>

                    <div className="rule-description">
                      <p>
                        <strong>Big Fish Daily</strong>
                      </p>
                      <ul>
                        <li>
                          <label>
                            <input
                              type="checkbox"
                              checked={
                                registeredActivities.bigFishDaily
                                  .level_one_500_heaviest_daily_fish
                              }
                              onChange={() =>
                                handleCheckboxChange(
                                  "bigFishDaily",
                                  "level_one_500_heaviest_daily_fish"
                                )
                              }
                            />
                            $500 - Level 1 - Heaviest Daily Fish Weighed Each
                            Day (Winner Each Day)
                          </label>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="container">
                  <div className="get-service space-remove">
                    <button
                      className="service-btn"
                      onClick={() => setFormStep((prevStep) => prevStep - 1)}
                      disabled={loading}
                    >
                      Back
                    </button>
                    <button
                      className="service-btn"
                      onClick={handleNextStep}
                      disabled={loading}
                    >
                      {loading ? "Processing..." : "Next"}
                    </button>
                  </div>
                </div>
              </>
            )} */}
            {formStep === 2 && (
              <div className="row">
                <Elements stripe={stripePromise}>
                  <PaymentForm />
                </Elements>
                <div className="get-service d-flex space-remove mt-4">
                  <button
                    className="service-btn"
                    onClick={() => setFormStep((prevStep) => prevStep - 1)}
                  >
                    Back
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </section>
    </div>
  );
};

export default Registration;
