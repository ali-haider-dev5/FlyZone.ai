import React from "react";
// import CaptainImg from "../../../../assets/images/captain.jpg";
// import BoatImg1 from "../../../../assets/images/boat1.png";
// import BoatImg2 from "../../../../assets/images/boat2.png";
// import BoatImg3 from "../../../../assets/images/boat3.png";
// import BoatImg4 from "../../../../assets/images/boat4.png";
import { CaptainInformationWrapper } from "./style";

const CaptainInformation = () => {
  return (
    <CaptainInformationWrapper>
      <div className="container">
        <h5 className="fw-bold mb-3">Captain's Information</h5>
        <div className=" align-items-center mb-4 d-flex flex-row ">
          <div className="captain-img">
            {/* <img
              src={CaptainImg}
              alt="Captain"
              className="img-fluid rounded "
            /> */}
          </div>
          <div className=" d-flex flex-column w-50">
            <div className=" mb-2 d-flex flex-row">
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Captain Name</div>
                <div className="captain-field">
                  <input placeholder="Safdar Saud" />
                </div>
              </div>
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Phone no.</div>
                <div className="captain-field">
                  <input placeholder="823498364964" />
                </div>
              </div>
            </div>
            <div className=" mb-2 d-flex flex-row">
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Email</div>
                <div className="captain-field">
                  <input placeholder="SafdarSaud@gmail.com" />
                </div>
              </div>
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Address</div>
                <div className="captain-field">
                  <input placeholder="California" />
                </div>
              </div>
            </div>

            <div className="w-100 d-flex flex-column justify-content-center px-3">
              <div className="captain-info">Charter Price</div>
              <div className="bg-gradient">
                <div className="px-3 py-2">$320 Per Day</div>
              </div>
            </div>
          </div>
        </div>

        <h5 className="fw-bold mb-3">Boat's Information</h5>
        <div className="w-100 d-flex flex-row mb-3">
          <div className="boat-info  ">
            <div className=" mb-2 d-flex flex-row">
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Boat Name</div>
                <div className="captain-field">
                  <input placeholder="Enter boat name" />
                </div>
              </div>
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Boat ID:</div>
                <div className="captain-field">
                  <input placeholder="823498364964" />
                </div>
              </div>
            </div>
            <div className=" mb-2 d-flex flex-row">
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Status</div>
                <div className="captain-field">
                  <input placeholder="Enter boat name" />
                </div>
              </div>
              <div className="d-flex flex-column justify-content-center   px-3 w-100">
                <div className="captain-info">Tournament Name</div>
                <div className="captain-field">
                  <input placeholder="Chub Cay Classic" />
                </div>
              </div>
            </div>
            <div className="w-100 d-flex flex-column justify-content-center p-2">
              <div className="captain-info">
                What Kind Of Fishes Will You Do?
              </div>
              <div className="captain-field d-flex flex-column">
                <div className="boat-div d-flex flex-row align-items-center gap-2">
                  <div className="circle"></div>
                  <div>Inshore Fishing</div>
                </div>
                <div className="boat-div d-flex flex-row align-items-center gap-2">
                  <div className="circle"></div>
                  <div>Outshore Fishing</div>
                </div>
              </div>
            </div>
            <div className="w-100 d-flex flex-column justify-content-center p-2">
              <div className="captain-info">
                Which Fishing techniques you can try?
              </div>
              <div className="captain-field d-flex flex-column">
                <div className="boat-div d-flex flex-row align-items-center gap-2">
                  <div className="circle"></div>
                  <div>Inshore Fishing</div>
                </div>
                <div className="boat-div d-flex flex-row align-items-center gap-2">
                  <div className="circle"></div>
                  <div>Outshore Fishing</div>
                </div>
              </div>
            </div>
            <div className="w-100 d-flex flex-column justify-content-center p-2">
              <div className="captain-info">
                Which amenities are available onboard?
              </div>
              <div className="captain-field d-flex flex-column">
                <div className="boat-div d-flex flex-row align-items-center gap-2">
                  <div className="circle"></div>
                  <div>Inshore Fishing</div>
                </div>
                <div className="boat-div d-flex flex-row align-items-center gap-2">
                  <div className="circle"></div>
                  <div>Outshore Fishing</div>
                </div>
              </div>
            </div>
          </div>
          <div className=" boat-info-img  ">
            <div className="">
              <div className="col-12">
                {/* <img
                  src={BoatImg1}
                  alt="Main Boat"
                  className="img-fluid rounded"
                /> */}
              </div>
              <div className="row  py-2">
                {/* {[BoatImg2, BoatImg3, BoatImg4].map((img, idx) => (
                  <div className="boat-sub-img col-4" key={idx}>
                    <img
                      src={img}
                      alt={`Boat ${idx + 2}`}
                      className="rounded "
                    />
                  </div>
                ))} */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CaptainInformationWrapper>
  );
};

export default CaptainInformation;