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
      teamMembersList: prev.teamMembersList.filter(
        (member) => member._id !== memberId
      ),
    }));
  };
  const addMembersToTeam = (updatedTeamData) => {
    setSelectedTeamData((prev) => ({
      ...prev,
      teamMembersList: updatedTeamData,
    }));
  };

  return (
    <TeamContext.Provider
      value={{
        selectedTeamData,
        selectTeam,
        removeMemberFromTeam,
        addMembersToTeam,
      }}
    >
      {children}
    </TeamContext.Provider>
  );
};
