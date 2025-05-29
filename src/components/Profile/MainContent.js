import React from "react";
import MyProfile from "./MyProfile";
import Tournaments from "./Tournaments";
import MyTeam from "./MyTeam";
import ApprovalRequest from "./ApprovalRequest";
import CharterYourBoat from "./CharterYourBoat";

const MainContent = ({ profileType, activeTab }) => {
  switch (activeTab) {
    case "My Profile":
      return <MyProfile />;
    case "Tournaments":
      return <Tournaments profileType={profileType} />;
    case "My Team":
      return <MyTeam />;
    // case "Approval Request":
    //   return <ApprovalRequest />;
    case "Charter Your Boat":
      return <CharterYourBoat />;
    default:
      return <MyProfile />;
  }
};

export default MainContent;
