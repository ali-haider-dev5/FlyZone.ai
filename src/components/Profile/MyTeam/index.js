import React, { useState } from "react";
import TeamList from "./TeamList";
import TeamDetails from "./TeamDetails";
import { MyTeamWrapper } from "./style";

function MyTeam({ profileType: initialType = "captain" }) {
  const [selectedTeamId, setSelectedTeamId] = useState(null);

  const handleSelectTeam = (id) => {
    setSelectedTeamId(id);
  };

  const handleBack = () => {
    setSelectedTeamId(null);
  };

  return (
    <MyTeamWrapper>
      <div className="team-banner">
        {selectedTeamId ? (
          <TeamDetails teamId={selectedTeamId} onBack={handleBack} />
        ) : (
          <TeamList initialType={initialType} onSelectTeam={handleSelectTeam} />
        )}
      </div>
    </MyTeamWrapper>
  );
}

export default MyTeam;
