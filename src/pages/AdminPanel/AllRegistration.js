import React, { useState, useEffect } from "react";
import WahooOpenRegistration from "./BlueMarlineCove/WahooOpenRegistration";
import ChubCayRegistration from "./ChubClay/ChubCayRegistration";
import WestEndMeatRegistration from "./WestEndMeat/WestEndMeatRegistration";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "../../utils/helpers";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../assets/css/dashboard.css";

const TournamentRegistration = () => {
  const [tournament, setTournament] = useState("Chub Cay");
  const navigate = useNavigate()

  const handleDropdownChange = (e) => {
    setTournament(e.target.value);
  };

  useEffect(() => {
    pageInitialization();
  }, []);

  const pageInitialization = async () => {
    await checkIsUserLoggedIn();
  };

  const checkIsUserLoggedIn = async () => {
    const tokenValidation = await getTokenFromLocalStorage();
    if (!tokenValidation.token) {
      localStorage.clear();
      navigate("/login");
    }

    const isAdmin = await IsAdminLoggedIn();
    if (!isAdmin) {
      navigate("/");
    }
  };

  const renderTournamentComponent = () => {
    switch (tournament) {
      case "Wahoo Open":
        return <WahooOpenRegistration />;
      case "Chub Cay":
        return <ChubCayRegistration />;
      case "West End Meat":
        return <WestEndMeatRegistration />;
      default:
        return null;
    }
  };

  return (
    <div>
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
            <option value="Chub Cay">Chub Cay</option>
            <option value="Wahoo Open">
              Wahoo Open
            </option>
            <option value="West End Meat">
              West End Meat
            </option>

          </select>
        </div>
      </div>
      {renderTournamentComponent()}
    </div>
  );
};

export default TournamentRegistration;
