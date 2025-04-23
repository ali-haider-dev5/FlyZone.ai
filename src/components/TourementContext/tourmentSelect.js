// TournamentSelect.js
import React from "react";
import { useTournament } from "./tourmentContext";

const TournamentSelect = ({ value, onChange, children, className = "" }) => {
  return (
    <select
      id="dropdown"
      className={`${className}`}
      onChange={onChange}
      name="tournament"
      value={value}
    >
      {children}
    </select>
  );
};

export default TournamentSelect;
