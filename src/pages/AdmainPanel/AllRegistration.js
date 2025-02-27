import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import WahooOpenRegistration from "./BlueMarlineCove/WahooOpenRegistration";
import ChubCayRegistration from "./ChubClay/ChubCayRegistration";

import "../../assets/css/dashboard.css";

const TournamentRegistration = () => {
  const [tournament, setTournament] = useState("Wahoo Open");

  const handleDropdownChange = (e) => {
    setTournament(e.target.value);
  };

  const renderTournamentComponent = () => {
    switch (tournament) {
      case "Wahoo Open":
        return <WahooOpenRegistration />;
      case "Chub Clay":
        return <ChubCayRegistration />;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="main-content content-section">
        <div className="header-row">
          <h1>Registration</h1>
        </div>
        {/* Dropdown for selecting tournament */}
        <div className="d-flex justify-content-start mt-4">
          <div>
            <select
              id="dropdown"
              className="form-select custom-select"
              onChange={handleDropdownChange}
              name="tournament"
              value={tournament}
            >
              <option value="Wahoo Open">
                Wahoo Open
              </option>
              <option value="Chub Clay">Chub Clay</option>
            </select>
          </div>

        </div>
        {renderTournamentComponent()}
      </div>
    </DashboardLayout>
  );
};

export default TournamentRegistration;
