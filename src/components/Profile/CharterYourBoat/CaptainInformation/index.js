import React from "react";
import CaptainImg from "../../../../assets/images/captain.jpg";
import BoatImg1 from "../../../../assets/images/boat1.png";
import BoatImg2 from "../../../../assets/images/boat2.png";
import BoatImg3 from "../../../../assets/images/boat3.png";
import BoatImg4 from "../../../../assets/images/boat4.png";
import { CaptainInformationWrapper } from "./style";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";

const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  className = "",
  extraProps = {},
}) => (
  <InputWrapper>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        className={className}
        {...extraProps}
      />
    )}
  </InputWrapper>
);

const CaptainInformation = () => {
  return (
    <CaptainInformationWrapper>
      <div className="container">
        <h5 className="fw-bold mb-3">Captain's Information</h5>
        <div className=" mb-4 col row  ">
          <div className="col-12 col-lg-6 captain-img p-2">
            <img
              src={CaptainImg}
              alt="Captain"
              className="img-fluid rounded "
            />
          </div>
          <div className="col-12 col-lg-6 row p-2">
            <div className="row">
              <div className="col-md-6">
                <InputField
                  label="Captain Name"
                  placeholder="Write Captain Name"
                />
              </div>
              <div className="col-md-6">
                <InputField
                  label="Phone No."
                  placeholder="Write Phone Number"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <InputField label="Email" placeholder="Write Your Email" />
              </div>
              <div className="col-md-6">
                <InputField label="Address" placeholder="Write Your Address" />
              </div>
            </div>
            <div className="row">
              <div className="col-md-12">
                <InputField
                  label="Charter Price"
                  placeholder="$320 per day"
                  className="form-gradient"
                />
              </div>
            </div>
          </div>
        </div>

        <div className=" row mb-3">
          <div className="col-lg-6 row">
            <h5>Basic Information</h5>
            <div className=" row">
              <div className="col-md-6">
                <InputField label="Boat Name" placeholder="Write Boat Name" />
              </div>
              <div className="col-md-6">
                <InputField label="Boat ID:" placeholder="823498364964" />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <InputField label="Status" placeholder="occupied" />
              </div>
              <div className="col-md-6">
                <InputField label="Tournament" placeholder="Chub Cay Classic" />
              </div>
            </div>

            <div className="col-md-12">
              <h5>What Kind Of Fishes Will You Do?</h5>
              <div className="row check-bg-color">
                {[
                  "Inshore Fishing",
                  "Outshore Fishing",
                  "Reef Fishing",
                  "Wrack Fishing",
                ].map((index) => (
                  <div className="row" key={index}>
                    <div className="col-2 d-flex justify-content-center align-items-center">
                      <div className="circle"></div>
                    </div>
                    <div className="col-10">{index}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-md-12">
              <h5>What Kind Of Fishes Will You Do?</h5>
              <div className="row check-bg-color">
                {[
                  "Inshore Fishing",
                  "Outshore Fishing",
                  "Reef Fishing",
                  "Wrack Fishing",
                ].map((index) => (
                  <div className="row" key={index}>
                    <div className="col-2 d-flex justify-content-center align-items-center">
                      <div className="circle"></div>
                    </div>
                    <div className="col-10">{index}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-md-12">
              <h5>What Kind Of Fishes Will You Do?</h5>
              <div className="row check-bg-color">
                {[
                  "Inshore Fishing",
                  "Outshore Fishing",
                  "Reef Fishing",
                  "Wrack Fishing",
                ].map((index) => (
                  <div className="row" key={index}>
                    <div className="col-2 d-flex justify-content-center align-items-center">
                      <div className="circle"></div>
                    </div>
                    <div className="col-10">{index}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className=" col-12 col-lg-6   ">
            <div className=" col-12">
              {
                <img
                  src={BoatImg1}
                  alt="Main Boat"
                  className="object-fit-cover w-100 h-100 rounded"
                />
              }
            </div>
            <div className="row  py-2">
              {[BoatImg2, BoatImg3, BoatImg4].map((img, idx) => (
                <div className="boat-sub-img col-4" key={idx}>
                  <img src={img} alt={`Boat ${idx + 2}`} className="rounded " />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CaptainInformationWrapper>
  );
};

export default CaptainInformation;
