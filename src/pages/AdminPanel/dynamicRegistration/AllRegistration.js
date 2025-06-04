import { useState, useEffect } from "react";
import {
  useGetAllTournamentForAdminMutation,
} from "../../../features/tournaments/api";

import Select from "../../../components/Select";
import "../../../assets/css/dashboard.css";
import TableRegistration from "./tableRegistration";

const TournamentRegistration = () => {
  const [tournament, setTournament] = useState("");
  const [selectedTournamentId, setSelectedTournamentId] = useState(null);
  const [selectedName, setSelectedName] = useState('');

  const [showTournament, setShowTournament] = useState([]);
  const [getTournamentAPI] = useGetAllTournamentForAdminMutation();

  const fetchTournaments = async () => {
    try {
      const response = await getTournamentAPI();
      if (response?.data?.tournaments) {
        setShowTournament(response.data.tournaments);
        const filteredTournaments = response.data.tournaments.filter(
          (t) => t.slug !== "west-end-meat"
        );
        if (filteredTournaments.length > 0) {
          const firstTournament = filteredTournaments[filteredTournaments.length -1 ];
          setTournament(firstTournament.name.toLowerCase().replace(/\s+/g, "_"));
          setSelectedTournamentId(firstTournament.id);
          setSelectedName(firstTournament.slug);
        } else {
          setTournament("");
          setSelectedTournamentId(null);
          setSelectedName("");
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  const options = showTournament
    .filter((x) => x.slug !== "west-end-meat")
    .map((x) => ({
      value: x.name.toLowerCase().replace(/\s+/g, "_"),
      label: x.name,
      id: x.id,
      originalName: x.slug,
    }));

  const handleTournamentChange = (selectedOption) => {
    if (selectedOption) {
      setTournament(selectedOption.value);
      setSelectedTournamentId(selectedOption.id);
      setSelectedName(selectedOption.originalName);
    } else {
      setTournament("");
      setSelectedTournamentId(null);
      setSelectedName("");
    }
  };

  return (
    <div>
      <div className="header-row">
        <h1>Registration</h1>
      </div>
      <div className="d-flex justify-content-end mt-4 mb-2">
        <Select
          options={options}
          placeholder="Select Tournament"
          onChange={handleTournamentChange}
          value={options.find((option) => option.value === tournament)}
        />
      </div>
      <TableRegistration tournamentId={selectedTournamentId} name={selectedName} />
    </div>
  );
};

export default TournamentRegistration;