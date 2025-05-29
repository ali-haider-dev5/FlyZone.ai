import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  useGetAllTournamentForAdminMutation,
  useGetAllTournamentEventForAdminMutation,
} from "../../features/tournaments/api";
import { useNavigate } from "react-router-dom";
import WahooOpenRegistration from "./BlueMarlineCove/WahooOpenRegistration";
import ChubCayRegistration from "./ChubClay/ChubCayRegistration";
import WestEndMeatRegistration from "./WestEndMeat/WestEndMeatRegistration";
import BurunuBomaRegistration from "./BurunuBoma/BurunuBomaRegistration";
import Select from "../../components/Select";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "../../utils/helpers";
import { checkIsUserLoggedIn } from "../../utils/common";

import "../../assets/css/dashboard.css";

const TournamentRegistration = () => {
  const [tournament, setTournament] = useState("chub_cay");
  const [showTournament, setShowTournament] = useState([]);
  const [showTournamentEvent, setShowTournamentEvent] = useState([]);
  const [selectedTournament, setSelectedTournament] = useState(null);

  const [getTournamentAPI] = useGetAllTournamentForAdminMutation();
  const [getTournamentEventAPI] = useGetAllTournamentEventForAdminMutation();
  const navigate = useNavigate();
  const fetchTournamentsEvents = async () => {
    try {
      const response = await getTournamentEventAPI();
      if (response?.data?.tournaments) {
        setShowTournamentEvent(response.data.tournaments);
      } else {
      }
    } catch (err) {
      console.log(err);
    }
  };
  const fetchTournaments = async () => {
    try {
      const response = await getTournamentAPI();
      if (response?.data?.tournaments) {
        const filteredTournaments = response.data.tournaments.filter(
          (tournament) => tournament.slug !== "west-end-meat"
        );
        setShowTournament(filteredTournaments);
        console.log(filteredTournaments);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    pageInitialization();
    fetchTournaments();
    fetchTournamentsEvents();
  }, []);

  const pageInitialization = async () => {
    await checkIsUserLoggedIn(navigate);
  };
  const tournamentComponents = {
    wahoo: WahooOpenRegistration,
    chub_cay: ChubCayRegistration,
    west_end_meat: WestEndMeatRegistration,
    burunu_boma: BurunuBomaRegistration,
  };
  const renderTournamentComponent = () => {
    const Component = tournamentComponents[tournament];
    return Component && showTournamentEvent ? (
      <Component tournament={selectedTournament} />
    ) : null;
  };  

  const options = showTournament.map((x) => ({
    value: x.name.toLowerCase().replace(/\s+/g, "_"),
    label: x.name,
  }));

  return (
    <div>
      <div className="header-row">
        <h1>Registration</h1>
      </div>
      <div className="d-flex justify-content-end mt-4 mb-2">
        <Select
          options={options}
          placeholder="Select Tournament"
          onChange={(selected) => {
            const value = selected.value;
            setTournament(value);

            // Find the full tournament object by the transformed name
            const fullTournament = showTournamentEvent.find(
              (t) => t.name.toLowerCase().replace(/\s+/g, "_") === value
            );
            setSelectedTournament(fullTournament);
          }}
          value={options.find((option) => option.value === tournament)}
        />
      </div>
      {renderTournamentComponent()}
    </div>
  );
};

export default TournamentRegistration;
