import "../../../assets/css/dashboard.css";

const LeaderboardHeader = ({ tournament, day, handleDropdownChange }) => {
  const tournamentDays = {
    "Blue Marline Cove Wahoo Open": [
      { value: "1", label: "Day 1 - 17th January 2025" },
      { value: "2", label: "Day 2 - 18th January 2025" },
    ],
    "Chub Cay Classic": [
      { value: "1", label: "Day 1 - 13th March 2025" },
      { value: "2", label: "Day 2 - 14th March 2025" },
    ],
    "Chub Cay Open": [
      { value: "1", label: "Day 1 - 28th March 2025" },
      { value: "2", label: "Day 2 - 29th March 2025" },
    ],
    "Chub Cay Invitational": [
      { value: "1", label: "Day 1 - 12th April 2025" },
      { value: "2", label: "Day 2 - 13th April 2025" },
    ],
  };

  return (
    <div className="header">
      <div className="header-row mt-4"> 
      <h1>Leaderboard</h1>

      </div>
      <div className="content-section">
      <div className="d-flex justify-content-end filter-row w-100 gap-1">
      <div className="col-md-auto">
        <select
         id="dropdown"
                className="form-select custom-select"
          name="tournament"
          value={tournament}
          onChange={handleDropdownChange}
        >
          {Object.keys(tournamentDays).map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
        </select>
        </div>
        <div className="col-md-auto ms-1">
        <select
          id="dropdown"
                className="form-select custom-select"
          name="day"
          value={day}
          onChange={handleDropdownChange}
          disabled={!tournamentDays[tournament]}
        >
          {tournamentDays[tournament]?.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
        </div>
      </div>
      </div>
    </div>
  );
};

export default LeaderboardHeader;
