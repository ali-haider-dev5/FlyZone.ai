import React, { useState, useEffect } from "react";
import FlyzoneMemoriesWrpper from "./style";
import Select from "../../components/Select";

import { FaRegHeart, FaRegComment } from "react-icons/fa";
import { PiShareFatBold } from "react-icons/pi";

import MemoriesImage1 from "../../assets/images/memories-img-1.jpg";
import MemoriesImage2 from "../../assets/images/flyzone-memories-2.jpg";
import MemoriesImage3 from "../../assets/images/flyzone-memories-3.jpg";
import MemoriesImage4 from "../../assets/images/flyzone-memories-4.jpg";
import MemoriesImage5 from "../../assets/images/flyzone-memories-5.jpg";
import MemoriesImage6 from "../../assets/images/flyzone-memories-6.jpg";
import MemoriesImage7 from "../../assets/images/flyzone-memories-7.png";
import MemoriesImage8 from "../../assets/images/flyzone-memories-8.jpg";
import MemoriesImage9 from "../../assets/images/flyzone-memories-9.jpg";

// Reusable card component
const MemoryCard = ({ image, likes = 123, comments = 123, shares = 80 }) => (
  <div className="memories-card d-flex flex-column justify-content-center align-items-center">
    <div className="memories-image">
      <img src={image} alt="Memory" />
    </div>
    <div className="post-content d-flex flex-row justify-content-end align-items-center">
      <div className="px-2 d-flex flex-column justify-content-center align-items-center">
        <FaRegHeart color="black" size={24} />
        <div>{likes}</div>
      </div>
      <div className="px-2 d-flex flex-column justify-content-center align-items-center">
        <FaRegComment color="black" size={24} />
        <div>{comments}</div>
      </div>
      <div className="px-2 d-flex flex-column justify-content-center align-items-center">
        <PiShareFatBold color="black" size={24} />
        <div>{shares}</div>
      </div>
    </div>
  </div>
);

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
    const defaultOption = optionsData.find(
      (item) => item.name === "Chub Cay Classic 2025"
    );
    if (defaultOption) {
      setSelectedOption({
        value: defaultOption.name,
        label: defaultOption.name,
      });
    }
  }, [optionsData]);

  const memoryImages = [
    MemoriesImage1,
    MemoriesImage2,
    MemoriesImage3,
    MemoriesImage4,
    MemoriesImage5,
    MemoriesImage6,
    MemoriesImage7,
    MemoriesImage8,
    MemoriesImage9,
  ];

  return (
    <FlyzoneMemoriesWrpper>
      <div className="flyzone-memories">
        <div className="container-xxl d-flex flex-column justify-content-center align-items-center">
          <div className="d-flex flex-column flex-lg-row ">
            <div className="memories-heading d-flex flex-column justify-content-center">
              <h1 className="leaderboard-h1">
                <span>Flyzone Memories</span>
              </h1>
              <p className="pe-lg-5">
                Every great performance starts with the right foundation. At
                Flyzone, we provide the technology that powers excellence in
                sports and entertainment
              </p>
            </div>
            <div className="memories-dropdown-container">
              <Select
                options={optionsDataEvents}
                value={selectedOption}
                onChange={handleDropdownChange}
                placeholder="Select Tournament"
              />
            </div>
          </div>

          <div className="memories-grid">
            {memoryImages.map((img, i) => (
              <MemoryCard key={i} image={img} />
            ))}
          </div>
        </div>
      </div>
    </FlyzoneMemoriesWrpper>
  );
}
