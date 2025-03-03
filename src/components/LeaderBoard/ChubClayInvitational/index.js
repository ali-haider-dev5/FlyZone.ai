import React, { useState, useEffect } from "react";
import Table from "../../Table";

const ChubClayInvitational = ({ chubClayClassic }) => {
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
      item.fish_weights.forEach((fish) => {
        const dayKey = `day_${fish.day_number}`;

        if (transformedData[dayKey]) {
          transformedData[dayKey].push({
            id: item.id,
            boat_name: item.boat_name,
            captain_name: item.captain_name,
            hookup: fish.hook_up_time,
            release: fish.catch_up_time,
            species: fish.fish_type,
            point: "100",
          });
        }
      });

      transformedData.over_all.push({
        id: item.id,
        boat_name: item.boat_name,
        captain_name: item.captain_name,
        day_1_total:
          transformedData.day_1.filter((d) => d.boat_name === item.boat_name)
            .length * 100,
        day_2_total:
          transformedData.day_2.filter((d) => d.boat_name === item.boat_name)
            .length * 100,
        total_score:
          (transformedData.day_1.filter((d) => d.boat_name === item.boat_name)
            .length +
            transformedData.day_2.filter((d) => d.boat_name === item.boat_name)
              .length) *
          100,
      });
    });

    setTournamentData(transformedData);
  };

  const ChubCayDays = [
    { Header: "Boat Name", accessor: "boat_name" },
    { Header: "Captain Name", accessor: "captain_name" },
    { 
      Header: "Hook Up", 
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
      Header: "Releases",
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
    { Header: "Points", accessor: "point" },
  ];

  const ChubCayOverScore = [
    { Header: "Boat Name", accessor: "boat_name" },
    { Header: "Captain Name", accessor: "captain_name" },
    { Header: "Day 1", accessor: "day_1_total" },
    { Header: "Day 2", accessor: "day_2_total" },
    { Header: "Total score", accessor: "total_score" },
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
        <div className="title">Day no 1 - 13th March 2025</div>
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
        <div className="title">Day no 2 - 14th March 2025</div>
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

export default ChubClayInvitational;
