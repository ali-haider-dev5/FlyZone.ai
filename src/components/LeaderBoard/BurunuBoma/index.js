import React, { useState, useEffect } from "react";
import LeaderboardTable from "../LeaderBoardTable";

const BurunuBoma = ({ event, pageType = "full" }) => {
    const [tournamentData, setTournamentData] = useState({
        day_1: [],
        day_2: [],
        day_3: [],
        over_all: [],
        captainDetails: [],
    });

    useEffect(() => {
      if (event && event.length) {
        let day1 = [];
        let day2 = [];
        let day3 = [];
        let overall = [];
        let captainDetails = {};
    
        event.forEach((evt) => {
          const scoringData = evt?.scoring?.scooring || [];
          const captainId = evt?.captain?.id;
    
          if (!captainDetails[captainId]) {
            captainDetails[captainId] = {
              captain: evt.captain,
              day1Total: 0,
              day2Total: 0,
              day3Total: 0,
              overallTotal: 0,
              latestCatchUpTime: null, // ✅ this will store latest (most recent) catchUpTime
            };
          }
    
          scoringData.forEach((item) => {
            const catchTime = new Date(item.catchUpTime);
            const cap = captainDetails[captainId];
    
            // ✅ Track the most recent catchUpTime (even unapproved ones)
            if (
              !cap.latestCatchUpTime ||
              catchTime > new Date(cap.latestCatchUpTime)
            ) {
              cap.latestCatchUpTime = catchTime.toISOString();
            }
    
            if (item.isApproved) {
              if (item.day === 1) {
                day1.push({ ...item, captain: evt.captain });
                cap.day1Total += item.score;
              } else if (item.day === 2) {
                day2.push({ ...item, captain: evt.captain });
                cap.day2Total += item.score;
              } else if (item.day === 3) {
                day3.push({ ...item, captain: evt.captain });
                cap.day3Total += item.score;
              }
    
              overall.push({ ...item, captain: evt.captain });
              cap.overallTotal += item.score;
            }
          });
        });
    
        // ✅ Sort captains by total score DESC, then latest catchUpTime DESC
        const captainsArray = Object.values(captainDetails).sort((a, b) => {
          if (b.overallTotal !== a.overallTotal) {
            return b.overallTotal - a.overallTotal;
          }
    
          const aTime = a.latestCatchUpTime
            ? new Date(a.latestCatchUpTime).getTime()
            : -Infinity;
          const bTime = b.latestCatchUpTime
            ? new Date(b.latestCatchUpTime).getTime()
            : -Infinity;
    
          return bTime - aTime; // ✅ latest time comes first
        });
    
        setTournamentData({
          day_1: day1,
          day_2: day2,
          day_3: day3,
          over_all: overall,
          captainDetails: captainsArray,
        });
      }
    }, [event]);
    
    
    const ChubCayDays = [
        { Header: "Boat Name", accessor: "boat_name" },
        { Header: "Captain Name", accessor: "captain_name" },
        {
            Header: "Hook Up Time",
            accessor: "isKept",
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
            accessor: "isRelease",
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
        { Header: "Points", accessor: "score" },
    ];

    const renderTableData = (dayData) => {
      return dayData.map((data) => {
        const formattedSpecies = data.species
        ? data.species
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
        : "";
    
        return {
          boat_name: data.captain?.boatName,
          captain_name: data.captain?.firstName || "Unknown",
          isKept: data.isKept,
          isRelease: data.isRelease,
          species: formattedSpecies,
          score: data.score,
        };
      });
    };
    

    const day1Data = renderTableData(tournamentData.day_1);
    const day2Data = renderTableData(tournamentData.day_2);
    const day3Data = renderTableData(tournamentData.day_3);

    const ChubCayOverScore = [
        { Header: "Boat Name", accessor: "captainboatName" },
        { Header: "Captain Name", accessor: "captainName" },
        { Header: "Day 1", accessor: "day1Total" },
        { Header: "Day 2", accessor: "day2Total" },
        { Header: "Day 3", accessor: "day3Total" },
        { Header: "Total score", accessor: "overallTotal" },
    ];

    const formattedCaptainDetails = tournamentData.captainDetails?.map(
        (captainDetail) => ({
            captainboatName: captainDetail.captain?.boatName || "",
            captainName: `${captainDetail.captain?.firstName || ""} ${captainDetail.captain?.lastName || ""}`,
            day1Total: captainDetail.day1Total,
            day2Total: captainDetail.day2Total,
            day3Total: captainDetail.day3Total,
            overallTotal: captainDetail.overallTotal,
        })
    );

    return (
        <LeaderboardTable
            tabs={[
                { label: "Overall Score", key: "overall" },
                { label: "Day 1 - 2nd May, 2025", key: "day1" },
                { label: "Day 2 - 3rd May, 2025", key: "day2" },
                { label: "Day 3 - 4th May, 2025", key: "day3" }, {/* New Day 3 Tab */}
            ]}
            columnsMap={{
                overall: ChubCayOverScore,
                day1: ChubCayDays,
                day2: ChubCayDays,
                day3: ChubCayDays,
            }}
            dataMap={{
                overall: formattedCaptainDetails,
                day1: day1Data,
                day2: day2Data,
                day3: day3Data,
            }}
            pageType={pageType}
        />
    );
};

export default BurunuBoma;
