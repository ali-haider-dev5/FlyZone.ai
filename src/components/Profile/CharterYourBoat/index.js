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

        {/* If no boats yet */}
        {isChartered ? (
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
                  <button>Charter Your Boat</button>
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
        )}
      </div>
    </CharterYourBoatWrapper>
  );
}

export default CharterYourBoat;
