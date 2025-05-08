import React from "react";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";
import { CharterYourBoatWrapper } from "./style";

function CharterYourBoat() {
  return (
    <CharterYourBoatWrapper>
      <div className="charter-your-boat-banner">
        <div className=" charter-your-boat-headings d-flex flex-row align-items-center justify-content-between">
          <div>
            <div className="charter-your-boat-title">Charter Your Boat</div>
            <div className="charter-your-boat-content">
              Here you can charter your boats for a tournament
            </div>
          </div>
        </div>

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
      </div>
    </CharterYourBoatWrapper>
  );
}

export default CharterYourBoat;
