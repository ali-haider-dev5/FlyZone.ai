import React from "react";
import MyProfile from "./MyProfile";
import Tournaments from "./Tournaments";
import MyTeam from "./MyTeam";

const MainContent = ({ profileType, activeTab }) => {
  switch (activeTab) {
    case "My Profile":
      return <MyProfile />;
    case "Tournaments":
      return <Tournaments profileType={profileType} />;
    case "My Team":
      return <MyTeam />;
    case "Approval Request":
      return <div>Approval Request Content</div>;
    case "Charter Your Boat":
      return <div>Charter Your Boat Content</div>;
    default:
      return <div>Default Content</div>;
  }
};

export default MainContent;
