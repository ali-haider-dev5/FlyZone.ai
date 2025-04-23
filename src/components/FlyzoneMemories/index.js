import React, { useState, useEffect } from "react";
import FlyzoneMemoriesWrpper from "./style";

import Select from "../../components/Select";

export default function FlyzoneMemories() {
  const [optionsData, setOptionData] = useState([
    { name: "Blue Marlin Cove Wahoo Open" },
    { name: "Blue Marlin Cove Championship" },
    { name: "Chub Cay Classic 2025" },
    { name: "Chub Cay Open 2025" },
    { name: "Chub Cay Invitational 2025" },
    { name: "West End Meatfish Mania" },
  ]);
  const [selectedOption, setSelectedOption] = useState({
    value: "Chub Cay Classic 2025",
    label: "Chub Cay Classic 2025",
  });

  const optionsDataEvents = optionsData.map((x) => ({
    value: x.name,
    label: x.name,
  }));
  const handleDropdownChange = (selected) => {
    setSelectedOption(selected);
  };

  useEffect(() => {
    if (optionsData.length > 0) {
      const defaultOption = optionsData.find(
        (item) => item.name === "Chub Cay Classic 2025"
      );
      if (defaultOption) {
        setSelectedOption({
          value: defaultOption.name,
          label: defaultOption.name,
        });
      }
    }
  }, [optionsData]);

  return (
    <FlyzoneMemoriesWrpper>
      <div className="flyzone-memories">
        <div className=" container-xl">
          <div className="border border-danger d-flex flex-column flex-lg-row ">
            <div className="memories-heading border border-black d-flex flex-column  justify-content-center">
              <h1 className="leaderboard-h1 ">
                <span>Flyzone Memories</span>
              </h1>
              <p className="pe-lg-5">
                Every great performance starts with the right foundation. At
                Flyzone, we provide the technology that powers excellence in
                sports and entertainment
              </p>
            </div>
            <div className="memories-dropdown-container ">
              <Select
                options={optionsDataEvents}
                value={selectedOption}
                onChange={handleDropdownChange}
                placeholder="Select Tournament"
              />
            </div>
          </div>
        </div>
      </div>
    </FlyzoneMemoriesWrpper>
  );
}
