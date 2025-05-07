import React, { createContext, useContext, useState } from "react";

const TeamContext = createContext();

export const useTeam = () => useContext(TeamContext);

export const TeamProvider = ({ children }) => {
  const [selectedTeamData, setSelectedTeamData] = useState(null);

  const selectTeam = (team) => {
    setSelectedTeamData(team);
  };

  const removeMemberFromTeam = (memberId) => {
    setSelectedTeamData((prev) => ({
      ...prev,
      members: prev.members.filter((member) => member.id !== memberId),
    }));
  };

  return (
    <TeamContext.Provider value={{ selectedTeamData, selectTeam, removeMemberFromTeam }}>
      {children}
    </TeamContext.Provider>
  );
};
