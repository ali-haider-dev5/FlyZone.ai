import React from "react";
import { TournamentsWrapper } from "./style";
import NextEvents from "../../NextEvents";

function Tournaments({ profileType }) {
  return (
    <TournamentsWrapper>
      <div className=" tournament-main d-flex flex-column">
        <div className="tournament-headings d-flex flex-column">
          <div className="tournament-title">Tournaments</div>
          <div className="tournament-content">
            Here you can see available tournaments
          </div>
        </div>
        {profileType === "captain" && (
          <div className="tournaments-card d-flex flex-column justify-content-center">
            <div className="tournament-card-heading">
              Registered Tournaments
            </div>
            <div className="tournaments-card-content">
              <NextEvents type="registered" />
            </div>
          </div>
        )}
        <div className="tournaments-card d-flex flex-column justify-content-center ">
          <div className="tournament-card-heading">Available Tournaments</div>
          <div className="tournaments-card-content">
            <NextEvents type="available" />
          </div>
        </div>
      </div>
    </TournamentsWrapper>
  );
}

export default Tournaments;
