import React, { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import Table from "../../Table";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import Avatar from 'react-avatar';

const ChubClayClassicLeaderBoard = ({ chubClayClassic }) => {
  const [tournamentData, setTournamentData] = useState({
    day_1: [],
    day_2: [],
    over_all: [],
  });
  const [pageNumber, setPageNumber] = useState({
    day_1: 0,
    day_2: 0,
    over_all: 0,
  });
  const itemsPerPage = 15;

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
      let earliestCatchOverall = null;
      let earliestCatchDay1 = null;
      let earliestCatchDay2 = null;

      item.fish_weights.forEach((fish) => {
        const dayKey = `day_${fish.day_number}`;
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
          transformedData[dayKey].unshift({
            id: item.id,
            boat_name: item.boat_name,
            captain_name: item.captain_name,
            hookup: fish.hook_up_time,
            release: fish.catch_up_time,
            species: fish.fish_type,
            point: points,
            profile_image: item?.user?.profile_image || item?.boat_name ,
          });

          const fishCatchTime = new Date(fish.catch_up_time);
          if (fish.day_number === 1) {
            day1Score += points;
            if (!earliestCatchDay1 || fishCatchTime < earliestCatchDay1) {
              earliestCatchDay1 = fishCatchTime;
            }
          } else if (fish.day_number === 2) {
            day2Score += points;
            if (!earliestCatchDay2 || fishCatchTime < earliestCatchDay2) {
              earliestCatchDay2 = fishCatchTime;
            }
          }

          if (!earliestCatchOverall || fishCatchTime < earliestCatchOverall) {
            earliestCatchOverall = fishCatchTime;
          }
        }
      });

      if (day1Score > 0 || day2Score > 0) {
        transformedData.over_all.push({
          id: item.id,
          boat_name: item.boat_name,
          captain_name: item.captain_name,
          profile_image: item?.user?.profile_image || item?.boat_name,
          day_1_total: day1Score,
          day_2_total: day2Score,
          total_score: day1Score + day2Score,
          earliest_catch_overall: earliestCatchOverall ? earliestCatchOverall.getTime() : Infinity,
          earliest_catch_day_1: earliestCatchDay1 ? earliestCatchDay1.getTime() : Infinity,
          earliest_catch_day_2: earliestCatchDay2 ? earliestCatchDay2.getTime() : Infinity,
        });
      }
    });

    transformedData.over_all.sort((a, b) => {
      if (b.total_score !== a.total_score) {
        return b.total_score - a.total_score;
      }
      if (a.earliest_catch_overall !== b.earliest_catch_overall) {
        return a.earliest_catch_overall - b.earliest_catch_overall;
      }
      if (a.earliest_catch_day_1 !== b.earliest_catch_day_1) {
        return a.earliest_catch_day_1 - b.earliest_catch_day_1;
      }
      return a.earliest_catch_day_2 - b.earliest_catch_day_2;
    });

    setTournamentData(transformedData);
  };


  const getPaginatedData = (data, page) => {
    const startIndex = page * itemsPerPage;
    return data.slice(startIndex, startIndex + itemsPerPage);
  };

  const handlePageClick = (selected, key) => {
    setPageNumber((prev) => ({
      ...prev,
      [key]: selected.selected,
    }));
  };

  const ProfileColumn = {
    Header: "Profile",
    accessor: "profile_image",
    Cell: ({ value }) => {
      const isUrl = value && (value.startsWith("http://") || value.startsWith("https://"));
      return isUrl ? (
        <Avatar size="120" src={value} round={true} />
      ) : (
        <Avatar size="120" name={value} round={true} />
      );
    },
  };

  const ChubCayDays = [
    ProfileColumn,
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
    { Header: "Points", accessor: "point" },
  ];

  const ChubCayOverScore = [
    ProfileColumn,
    { Header: "Boat Name", accessor: "boat_name" },
    { Header: "Captain Name", accessor: "captain_name" },
    { Header: "Day 1", accessor: "day_1_total" },
    { Header: "Day 2", accessor: "day_2_total" },
    { Header: "Total score", accessor: "total_score" },
  ];

  return (
    <>
      {/* Overall */}
      <div className="table-section">
        <div className="title">Overall Score</div>
        <div className="table-row my-2">
          <Table
            columns={ChubCayOverScore}
            data={getPaginatedData(tournamentData?.over_all, pageNumber.over_all)}
            isEditable={false}
            isDeletable={false}
          />
          {tournamentData?.over_all.length > itemsPerPage && (
            <ReactPaginate
              previousLabel={<FaAngleLeft />}
              nextLabel={<FaAngleRight />}
              breakLabel={"..."}
              pageCount={Math.ceil(tournamentData?.over_all.length / itemsPerPage)}
              marginPagesDisplayed={2}
              pageRangeDisplayed={3}
              onPageChange={(selected) => handlePageClick(selected, "over_all")}
              containerClassName={"pagination"}
              pageClassName={"page-item"}
              pageLinkClassName={"page-link"}
              previousClassName={"page-item"}
              previousLinkClassName={"page-link"}
              nextClassName={"page-item"}
              nextLinkClassName={"page-link"}
              breakClassName={"page-item"}
              breakLinkClassName={"page-link"}
              activeClassName={"active"}
            />
          )}
        </div>
      </div>

      {/* Day 1 */}
      <div className="table-section">
        <div className="title">Day 1 - 14th March 2025</div>
        <div className="table-row my-2">
          <Table
            columns={ChubCayDays}
            data={getPaginatedData(tournamentData?.day_1, pageNumber.day_1)}
            isEditable={false}
            isDeletable={false}
          />
          {tournamentData?.day_1.length > itemsPerPage && (
            <ReactPaginate
              previousLabel={<FaAngleLeft />}
              nextLabel={<FaAngleRight />}
              breakLabel={"..."}
              pageCount={Math.ceil(tournamentData?.day_1.length / itemsPerPage)}
              marginPagesDisplayed={2}
              pageRangeDisplayed={3}
              onPageChange={(selected) => handlePageClick(selected, "day_1")}
              containerClassName={"pagination"}
              pageClassName={"page-item"}
              pageLinkClassName={"page-link"}
              previousClassName={"page-item"}
              previousLinkClassName={"page-link"}
              nextClassName={"page-item"}
              nextLinkClassName={"page-link"}
              breakClassName={"page-item"}
              breakLinkClassName={"page-link"}
              activeClassName={"active"}
            />
          )}
        </div>
      </div>

      {/* Day 2 */}
      <div className="table-section">
        <div className="title">Day 2 - 15th March 2025</div>
        <div className="table-row my-2">
          <Table
            columns={ChubCayDays}
            data={getPaginatedData(tournamentData?.day_2, pageNumber.day_2)}
            isEditable={false}
            isDeletable={false}
          />
          {tournamentData?.day_2.length > itemsPerPage && (
            <ReactPaginate
              previousLabel={<FaAngleLeft />}
              nextLabel={<FaAngleRight />}
              breakLabel={"..."}
              pageCount={Math.ceil(tournamentData?.day_2.length / itemsPerPage)}
              marginPagesDisplayed={2}
              pageRangeDisplayed={3}
              onPageChange={(selected) => handlePageClick(selected, "day_2")}
              containerClassName={"pagination"}
              pageClassName={"page-item"}
              pageLinkClassName={"page-link"}
              previousClassName={"page-item"}
              previousLinkClassName={"page-link"}
              nextClassName={"page-item"}
              nextLinkClassName={"page-link"}
              breakClassName={"page-item"}
              breakLinkClassName={"page-link"}
              activeClassName={"active"}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default ChubClayClassicLeaderBoard;
