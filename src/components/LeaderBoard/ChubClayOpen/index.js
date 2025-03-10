import React, { useState, useEffect } from "react";
import Table from "../../Table";

const ChubClayOpen = ({ chubClayClassic }) => {
  const [tournamentData, setTournamentData] = useState({
    day_1: [],
    day_2: [],
    over_all: [],
  });

  useEffect(() => {
    leaderBoardDataHandler();
  }, [chubClayClassic]);

  const leaderBoardDataHandler = () => {
    const transformedData = {
      day_1: [],
      day_2: [],
      over_all: [],
    };
  
    chubClayClassic.forEach((item) => {
      let day1Score = 0;
      let day2Score = 0;
  
      item.fish_weights.forEach((fish) => {
        const dayKey = `day_${fish.day_number}`;
  
        // Assign points based on fish type
        let points = 0;
        switch (fish.fish_type) {
          case "Blue Marlin":
            points = 500;
            break;
          case "White Marlin":
            points = 200;
            break;
          case "Sail Fish":
            points = 100;
            break;
          default:
            points = 0;
        }
  
        if (transformedData[dayKey]) {
          transformedData[dayKey].push({
            id: item.id,
            boat_name: item.boat_name,
            captain_name: item.captain_name,
            hookup: fish.hook_up_time,
            release: fish.catch_up_time,
            species: fish.fish_type,
            point: points, // Assign calculated points
          });
  
          // Accumulate total score for the day
          if (fish.day_number === 1) {
            day1Score += points;
          } else if (fish.day_number === 2) {
            day2Score += points;
          }
        }
      });
  
      // Ensure unique boat entries in overall leaderboard
      const existingBoat = transformedData.over_all.find(
        (entry) => entry.boat_name === item.boat_name
      );
  
      if (existingBoat) {
        existingBoat.day_1_total += day1Score;
        existingBoat.day_2_total += day2Score;
        existingBoat.total_score += day1Score + day2Score;
      } else {
        transformedData.over_all.push({
          id: item.id,
          boat_name: item.boat_name,
          captain_name: item.captain_name,
          day_1_total: day1Score,
          day_2_total: day2Score,
          total_score: day1Score + day2Score,
        });
      }
    });
  
    setTournamentData(transformedData);
  };
  

  const ChubCayDays = [
    { Header: "Boat Name", accessor: "boat_name" },
    { Header: "Captain Name", accessor: "captain_name" },
    { 
      Header: "Hook Up Time", 
      accessor: "hookup",
      Cell: ({ value }) =>
        value
          ? new Date(value).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
          : "N/A",
    },
    {
      Header: "Catch Up Time",
      accessor: "release",
      Cell: ({ value }) =>
        value
          ? new Date(value).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
          : "N/A",
    },
    { Header: "Species", accessor: "species" },
    { Header: "Points", accessor: "point" , sortType: "basic", id: "total_weight"},
  ];

  const ChubCayOverScore = [
    { Header: "Boat Name", accessor: "boat_name" },
    { Header: "Captain Name", accessor: "captain_name" },
    { Header: "Day 1", accessor: "day_1_total" },
    { Header: "Day 2", accessor: "day_2_total" },
    { Header: "Total score", accessor: "total_score" , sortType: "basic", id: "total_weight"},
  ];

  return (
    <>
      {/* Overall Chub Cay Classic */}
      <div className="table-section">
        <div className="title">Overall Score</div>
        <div className="table-row my-2">
          {tournamentData?.over_all.length > 0 ? (
            <Table
              columns={ChubCayOverScore}
              data={tournamentData?.over_all}
              isEditable={false}
              isDeletable={false}
            />
          ) : (
            <div className="text-center my-3">No Data Found</div>
          )}
        </div>
      </div>

      {/* Day 1 */}
      <div className="table-section">
        <div className="title">Day 1 - 28th March 2025</div>
        <div className="table-row my-2">
          {tournamentData?.day_1.length > 0 ? (
            <Table
              columns={ChubCayDays}
              data={tournamentData?.day_1}
              isEditable={false}
              isDeletable={false}
            />
          ) : (
            <div className="text-center my-3">No Data Found</div>
          )}
        </div>
      </div>

      {/* Day 2 */}
      <div className="table-section">
        <div className="title">Day 2 - 29th March 2025</div>
        <div className="table-row my-2">
          {tournamentData?.day_2.length > 0 ? (
            <Table
              columns={ChubCayDays}
              data={tournamentData?.day_2}
              isEditable={false}
              isDeletable={false}
            />
          ) : (
            <div className="text-center my-3">No Data Found</div>
          )}
        </div>
      </div>
    </>
  );
};

export default ChubClayOpen;
