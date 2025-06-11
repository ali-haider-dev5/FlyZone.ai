import React, { useState } from "react";
import TeamList from "./TeamList";
import TeamDetails from "./TeamDetails";
import { MyTeamWrapper } from "./style";
import { TeamProvider } from "./TeamContext";

function MyTeam({ profileType: initialType = "captain" }) {
  const [selectedTeamId, setSelectedTeamId] = useState(null);

  const handleSelectTeam = (id) => {
    setSelectedTeamId(id);
  };

  const handleBack = () => {
    setSelectedTeamId(null);
  };

  return (
    <TeamProvider>
      <MyTeamWrapper>
        <div className="team-banner">
          {selectedTeamId ? (
            <TeamDetails teamId={selectedTeamId} onBack={handleBack} />
          ) : (
            <TeamList
              initialType={initialType}
              onSelectTeam={handleSelectTeam}
            />
          )}
        </div>
      </MyTeamWrapper>
    </TeamProvider>
  );
}

export default MyTeam;
