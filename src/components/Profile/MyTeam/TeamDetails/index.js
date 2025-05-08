import React from "react";
import {
  TeamDetailsWrapper,
  Banner,
  LogoWrapper,
  Content,
  BackButton,
} from "./style";
import { FaArrowLeftLong } from "react-icons/fa6";
import TeamDetailsTabs from "./TeamDetailsTabs";
import { useTeam } from "../TeamContext";
function TeamDetails({ onBack }) {
const { selectedTeamData } = useTeam();

  return (
    <TeamDetailsWrapper>
      <div className="team-details-main">
        <Banner src={selectedTeamData?.imageUrl} />
        <div className="d-flex flex-row position-relative">
          <LogoWrapper>
            <img src={selectedTeamData?.imageUrl} alt="Team logo" />
          </LogoWrapper>
          <Content>
            <h1>{selectedTeamData?.team}</h1>
            <p>{selectedTeamData?.eventName}</p>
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
