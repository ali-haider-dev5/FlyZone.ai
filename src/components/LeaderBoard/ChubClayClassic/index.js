import React, { useState, useEffect } from "react";
import Table from "../../Table";

const ChubClayClassicLeaderBoard = ({ chubClayClassic }) => {
  useEffect(() => {
    leaderBoardDataHandler();
  }, []);

  const leaderBoardDataHandler = () => {
    console.log("chubClayClassic : ", chubClayClassic);
  };
  const ChubCayDays = [
    {
      Header: "Boat Name",
      accessor: "boat_name",
    },
    {
      Header: "Captain Name",
      accessor: "captain_name",
    },
    {
      Header: "Hook Up",
      accessor: "hookup",
    },
    {
      Header: "Releases",
      accessor: "release",
    },
    {
      Header: "Specied",
      accessor: "species",
    },
    {
      Header: "Points",
      accessor: "point",
    },
  ];
  const ChubCayOverScore = [
    {
      Header: "Boat Name",
      accessor: "boat_name",
    },
    {
      Header: "Captain Name",
      accessor: "captain_name",
    },
    {
      Header: "Day 1",
      accessor: "day_1_total",
    },
    {
      Header: "Day 2",
      accessor: "day_2_total",
    },
    {
      Header: "Total score",
      accessor: "total_score",
    },
  ]
  const tournamentData = {
    day_1: [
      {
        id: 1,
        boat_name: "fatima",
        captain_name: "fatima",
        hookup: "910",
        release: "910",
        species: "SailFish",
        point: "100"
      }
    ],
    day_2: [
      {
        id: 1,
        boat_name: "fatima",
        captain_name: "fatima",
        hookup: "910",
        release: "910",
        species: "SailFish",
        point: "100"
      }
    ],

    over_all: [
      {
        id: 1,
        boat_name: "No Answer",
        captain_name: "Chris Beiser",
        day_1_total: 100,
        day_2_total: 0,
        total_score: 100
      }
    ]

  };


  return (
    <>

      {/* Overall Chub Cay Classic */}
      <div className="table-section">
        <div className="title">Over Score </div>
        <div className="table-row my-2">
          <Table
            columns={ChubCayOverScore}
            data={tournamentData?.over_all}
            isEditable={false}
            isDeletable={false}
          />
        </div>
      </div>
      <div className="table-section">
        <div className="title">Day no 01 </div>
        <div className="table-row my-2">
          <Table
            columns={ChubCayDays}
            data={tournamentData?.day_1}
            isEditable={false}
            isDeletable={false}
          />
        </div>
      </div>
      <div className="table-section">
        <div className="title">Day no 02 </div>
        <div className="table-row my-2">
          <Table
            columns={ChubCayDays}
            data={tournamentData?.day_2}
            isEditable={false}
            isDeletable={false}
          />
        </div>
      </div>

    </>
  );
};

export default ChubClayClassicLeaderBoard;
