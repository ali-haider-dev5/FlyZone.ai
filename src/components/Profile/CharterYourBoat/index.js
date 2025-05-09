import React, { useState } from "react";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";
import BoatImg1 from "../../../assets/images/Boat-1.jpg";
import { CharterYourBoatWrapper } from "./style";
import CaptainInformation from "./CaptainInformation"; // adjust path if needed

function CharterYourBoat() {
  const [isChartered, setIsChartered] = useState(false);
  const [showCaptainInfo, setShowCaptainInfo] = useState(false);

  const handleSeeDetails = () => {
    setShowCaptainInfo(true);
  };

  const handleBack = () => {
    setShowCaptainInfo(false);

import {
  AddEventWrapper,
  InputWrapper,
} from "../../../pages/AdminPanel/Tournaments/AddEvent/style";
import { FileUpload } from "../../../components/FileUpload/index";
import { useForm } from "react-hook-form";
import { FiPlus } from "react-icons/fi";
import Button from "../../../components/Button/index";
import { Stepper, Step } from "react-form-stepper";
import CaptainInformation from "./CaptainInformation";

// Input Field
const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  extraProps = {},
}) => (
  <InputWrapper>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input type={type} placeholder={placeholder} {...extraProps} />
    )}
  </InputWrapper>
);

// Schedule Wrapper
const ScheduleSection = ({ title, children, notVisible }) => (
  <div className="event-box bg-white">
    <h5>{title}</h5>
    {children}
    {!notVisible && (
      <div className="action-box d-flex justify-content-between">
        <div className="cursor-pointer">
          <FiPlus /> Add Information
        </div>
        <div className="text-underline">Remove Section</div>
      </div>
    )}
  </div>
);

function CharterYourBoat() {
  const [formStep, setFormStep] = useState(0);
  const [data, setData] = useState(2);

  const steps = ["Boat Information", "Availability", "Fishing Info", "Pricing"];
  const [showForm, setShowForm] = useState(false);
  const { register, handleSubmit } = useForm();
  const [imageUrl, setImageUrl] = useState("");
  const TOTAL_STEPS = 3;
  const handleImageUpload = (url) => {
    setImageUrl(url);
  };
  const onSubmit = (data) => {
    if (formStep < TOTAL_STEPS - 1) {
      nextStep();
    } else {
      // final submit
      console.log("Submitting form", data);
    }
  };

  const nextStep = () => {
    setFormStep((prevStep) => prevStep + 1);
  };

  const prevStep = () => {
    setFormStep((prevStep) => Math.max(prevStep - 1, 0));

  };

  const [showCaptainInfo, setShowCaptainInfo] = useState(false);

  const handleSeeDetails = () => {
    setShowCaptainInfo(true);
  };

  const handleBack = () => {
    setShowCaptainInfo(false);
  };
  return (
    <CharterYourBoatWrapper>
      <div className="charter-your-boat-banner">
        {/* Header */}
        <div className="charter-your-boat-headings d-flex flex-row align-items-center justify-content-between">
          <div>
            <div className="charter-your-boat-title">Charter Your Boat</div>
            <div className="charter-your-boat-content">
              Here you can charter your boats for a tournament
            </div>
          </div>
          <button className="btn btn-outline-primary load-more-btnn">
            Add Your Boat
          </button>
        </div>


        {!showForm ? (
          <div className="charter-your-boats-card d-flex flex-column justify-content-center">
            <div className="charter-your-boats-card-content">
              <div className="charter-your-boat-empty m-auto d-flex flex-column align-items-center justify-content-center">
                <div className="charter-your-boat-img w-100">
                  <img src={MyTeamImage} alt="No teams" className="w-100" />
                </div>
                <div className="charter-your-boat-card-text">
                  You have no boat to charter.
                </div>
                <div className="see-boats">

                  <button onClick={() => setShowForm(true)}>
                    Charter Your Boat
                  </button>

                </div>
              </div>
            </div>
          </div>
        ) : (

          <>
            {/* 🚨 This block will be conditionally swapped */}
            {!showCaptainInfo ? (
              <div className="d-flex flex-column">
                {/* Occupied Boats */}
                <div className="charter-your-boat-card d-flex flex-column justify-content-center">
                  <div className="charter-your-boat-heading">
                    Occupied Boats
                  </div>
                  <div className="charter-your-boat-container row gap-2">
                    <div className="charter-your-boat-sub-card col-4 d-flex flex-column justify-content-center align-items-center">
                      <div className="charter-your-boat-img-card">
                        <img src={BoatImg1} alt="Boat" />
                      </div>
                      <div className="charter-your-boat-name d-flex flex-column">
                        <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                          <div>Boat Name</div>
                          <div>Destroyer</div>
                        </div>
                        <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                          <div>From</div>
                          <div className="charter-your-boat-date">
                            24 March 2025
                          </div>
                        </div>
                        <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                          <div>To</div>
                          <div className="charter-your-boat-date">
                            24 March 2025
                          </div>
                        </div>
                        <div
                          className="charter-your-boat-details"
                          style={{ cursor: "pointer", color: "#0584fa" }}
                          onClick={handleSeeDetails}
                        >
                          See Details Here
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="charter-your-boat-card d-flex flex-column justify-content-center">
                  <div className="charter-your-boat-heading">
                    Free to Occupy
                  </div>
                  <div className="charter-your-boat-container row gap-2">
                    {[1, 2].map((_, idx) => (
                      <div
                        key={idx}
                        className="charter-your-boat-sub-card col-4 d-flex flex-column justify-content-center align-items-center"
                      >
                        <div className="charter-your-boat-img-card">
                          <img src={BoatImg1} alt="Boat" />
                        </div>
                        <div className="charter-your-boat-name d-flex flex-column">
                          <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                            <div>FZ Catcher</div>
                            <div className="charter-your-boat-date">
                              2012 Model
                            </div>
                          </div>
                          <div
                            className="charter-your-boat-details"
                            style={{ cursor: "pointer", color: "#0584fa" }}
                            onClick={handleSeeDetails}
                          >
                            See Details Here
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="px-3 py-2">
                <button
                  className="btn btn-outline-primary load-more-btnn mb-3"
                  onClick={handleBack}
                >
                  ← Back
                </button>
                <CaptainInformation />
              </div>
            )}
          </>

          <AddEventWrapper>
            {data > 0 ? (
              <>
                {/* sameen changing */}

                {showCaptainInfo ? (
                  <>
                    {" "}
                    <div className="px-3 py-2">
                      <button
                        className="btn btn-outline-primary load-more-btnn mb-3"
                        onClick={handleBack}
                      >
                        ← Back
                      </button>

                      <CaptainInformation />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="d-flex flex-column">
                      {/* Occupied Boats */}
                      <div className="charter-your-boat-card d-flex flex-column justify-content-center">
                        <div className="charter-your-boat-heading">
                          Occupied Boats
                        </div>
                        <div className="charter-your-boat-container row gap-2">
                          <div className="charter-your-boat-sub-card col-4 d-flex flex-column justify-content-center align-items-center">
                            <div className="charter-your-boat-img-card">
                              {/* <img src={BoatImg1} alt="Boat" /> */}
                            </div>
                            <div className="charter-your-boat-name d-flex flex-column">
                              <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                                <div>Boat Name</div>
                                <div>Destroyer</div>
                              </div>
                              <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                                <div>From</div>
                                <div className="charter-your-boat-date">
                                  24 March 2025
                                </div>
                              </div>
                              <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                                <div>To</div>
                                <div className="charter-your-boat-date">
                                  24 March 2025
                                </div>
                              </div>
                              <div
                                className="charter-your-boat-details"
                                style={{ cursor: "pointer", color: "#0584fa" }}
                                onClick={handleSeeDetails}
                              >
                                See Details Here
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="charter-your-boat-card d-flex flex-column justify-content-center">
                        <div className="charter-your-boat-heading">
                          Free to Occupy
                        </div>
                        <div className="charter-your-boat-container row gap-2">
                          {[1, 2].map((_, idx) => (
                            <div
                              key={idx}
                              className="charter-your-boat-sub-card col-4 d-flex flex-column justify-content-center align-items-center"
                            >
                              <div className="charter-your-boat-img-card">
                                {/* <img src={BoatImg1} alt="Boat" /> */}
                              </div>
                              <div className="charter-your-boat-name d-flex flex-column">
                                <div className="charter-your-boat-row d-flex flex-row w-100 justify-content-between">
                                  <div>FZ Catcher</div>
                                  <div className="charter-your-boat-date">
                                    2012 Model
                                  </div>
                                </div>
                                <div
                                  className="charter-your-boat-details"
                                  style={{
                                    cursor: "pointer",
                                    color: "#0584fa",
                                  }}
                                  onClick={handleSeeDetails}
                                >
                                  See Details Here
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </>
            ) : (
              <>
                <Stepper activeStep={formStep}>
                  {steps.map((label, index) => (
                    <>
                      <div
                        key={index}
                        className="d-flex flex-column align-items-center stepper-font-size"
                      >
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
                    </>
                  ))}
                </Stepper>
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Boat Information Step no 01 */}
                  {formStep >= 0 && (
                    <div className="row">
                      <div className="col-md-6">
                        <div className="p-4">
                          <h5>Basic Information</h5>
                          <div className="row">
                            <div className="col-md-6">
                              <InputField
                                label="Boat Name"
                                placeholder="Write Boat Name"
                              />
                            </div>
                            <div className="col-md-6">
                              <InputField
                                label="Boat Category"
                                placeholder="Sportfishing Boats"
                              />
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-md-6">
                              <InputField
                                label="Capacity"
                                placeholder="8 Persons"
                              />
                            </div>
                            <div className="col-md-6">
                              <InputField
                                label="Boat Length"
                                placeholder="32 ft"
                              />
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-md-6">
                              <InputField
                                label="Year Built"
                                placeholder="2022"
                              />
                            </div>
                            <div className="col-md-6">
                              <InputField
                                label="Boat Manufacturer"
                                placeholder="Arabian Craft"
                              />
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-md-6">
                              <InputField
                                label="Engine Model"
                                placeholder="2022"
                              />
                            </div>
                            <div className="col-md-6">
                              <InputField
                                label="Powered By"
                                placeholder="2 X 150Hp"
                              />
                            </div>
                          </div>
                          <InputField
                            label="Max Cruising Speed"
                            placeholder="60 kmh"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 bg-white">
                        <ScheduleSection
                          title="Upload Photo"
                          notVisible
                          className=" bg-white"
                        >
                          <FileUpload onImageUploaded={handleImageUpload} />
                        </ScheduleSection>
                      </div>
                    </div>
                  )}
                  {/* Available for Step no 02 */}
                  {formStep >= 1 && (
                    <>
                      <div className="row p-4 pt-0">
                        <div className="col-md-12">
                          <h5>Available For</h5>
                          <InputField
                            placeholder="Select Event Here"
                            extraProps={register("availability", {
                              required: "Availability is required",
                            })}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {formStep >= 2 && (
                    <>
                      <div className="row p-4 pt-0">
                        <div className="col-md-12">
                          <h5>What Kind Of Fishes Will You Do?</h5>
                          <div className="row check-bg-color">
                            {[
                              "Inshore Fishing",
                              "Outshore Fishing",
                              "Reef Fishing",
                              "Wrack Fishing",
                            ].map((fish, index) => (
                              <div className="col-md-3" key={index}>
                                <div className="form-check  ">
                                  <input
                                    type="checkbox"
                                    id={`fish-${index}`}
                                    value={fish}
                                    {...register("fishTypes")}
                                    className="form-check-input"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor={`fish-${index}`}
                                  >
                                    {fish}
                                  </label>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="col-md-12 mt-4">
                          <h5>Which Fishing techniques you can try?</h5>
                          <div className="row check-bg-color">
                            {[
                              "Bottom Fishing",
                              "Trolling",
                              "Spinning",
                              "Jigging",
                              "Popping",
                              "Handline",
                              "Spearfishing",
                            ].map((fish, index) => (
                              <div className="col-md-3" key={index}>
                                <div className="form-check ">
                                  <input
                                    type="checkbox"
                                    id={`fish-${index}`}
                                    value={fish}
                                    {...register("fishTypes")}
                                    className="form-check-input"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor={`fish-${index}`}
                                  >
                                    {fish}
                                  </label>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="col-md-12 mt-4">
                          <h5>Which amenities are available onboard?</h5>
                          <div className="row check-bg-color">
                            {[
                              "Toilet",
                              "GPS",
                              "Fish Finder",
                              "Ice Box",
                              "Live Bait Well",
                              "Handline",
                              "Spearfishing",
                            ].map((fish, index) => (
                              <div className="col-md-3" key={index}>
                                <div className="form-check ">
                                  <input
                                    type="checkbox"
                                    id={`fish-${index}`}
                                    value={fish}
                                    {...register("fishTypes")}
                                    className="form-check-input"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor={`fish-${index}`}
                                  >
                                    {fish}
                                  </label>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {formStep >= 3 && (
                    <>
                      <div className="row p-4 pt-0">
                        <div className="col-md-12">
                          <h5>Pricing</h5>
                          <InputField
                            placeholder="Enter Rental Price"
                            extraProps={register("availability", {
                              required: "Availability is required",
                            })}
                          />
                        </div>
                        <div className="col-md-12">
                          <h5>Any Comments?</h5>
                          <InputField
                            placeholder="Write anything you want to say about this."
                            extraProps={register("availability", {
                              required: "Availability is required",
                            })}
                          />
                        </div>
                      </div>
                    </>
                  )}
                  <div className="see-boats justify-content-center">
                    <button onClick={nextStep}>Continue</button>
                  </div>
                </form>
              </>
            )}
          </AddEventWrapper>

        )}
      </div>
    </CharterYourBoatWrapper>
  );
}

export default CharterYourBoat;
