import React from "react";
import {
  TeamDetailsWrapper,
  Banner,
  LogoWrapper,
  Content,
  BackButton,
} from "./style";
import { FaArrowLeftLong } from "react-icons/fa6";
import BannerImg from "../../../../assets/images/TeamDetailsBanner.png";
import LogoImg from "../../../../assets/images/TeamDetailsLogo.png";
import TeamDetailsTabs from "./TeamDetailsTabs";
import { useTeam } from "../TeamContext";
function TeamDetails({ teamId, onBack }) {
const { selectedTeamData, removeMemberFromTeam } = useTeam();
console.log('team', selectedTeamData )

  return (
    <TeamDetailsWrapper>
      <div className="team-details-main">
        <Banner src={BannerImg} />
        <div className="d-flex flex-row position-relative">
          <LogoWrapper>
            <img src={LogoImg} alt="Team logo" />
          </LogoWrapper>
          <Content>
            <h1>Team Fujairah Offshore Fishing</h1>
            <p>Bass Fishing Tournament</p>
          </Content>
        </div>

        <BackButton onClick={onBack}>
          <FaArrowLeftLong size={24} color="#fff" />
        </BackButton>
      </div>

      <div className="team-details-categories d-flex flex-column justify-content-center">
        <TeamDetailsTabs />
      </div>
    </TeamDetailsWrapper>
  );
}

export default TeamDetails;
