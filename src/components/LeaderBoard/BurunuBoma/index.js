import React, { useState, useEffect } from "react";
import LeaderboardTable from "../LeaderBoardTable";

const BurunuBoma = ({ event, pageType = "full" }) => {
    const [tournamentData, setTournamentData] = useState({
        day_1: [],
        day_2: [],
        over_all: [],
        captainDetails: [],
    });

    useEffect(() => {
        if (event && event.length) {
            let day1 = [];
            let day2 = [];
            let overall = [];
            let captainDetails = {};
    
            event.forEach((evt) => {
                const scooringData = evt?.scoring?.scooring || [];
    
                const captainId = evt?.captain?.id;
    
                if (!captainDetails[captainId]) {
                    captainDetails[captainId] = {
                        captain: evt.captain,
                        day1Total: 0,
                        day2Total: 0,
                        overallTotal: 0,
                        latestApprovedAt: null,
                    };
                }
    
                scooringData.forEach((item) => {
                    if (!item.isApproved) return;
    
                    const score = item.score || 0;
    
                    if (item.day === 1) {
                        day1.push({
                            ...item,
                            captain: evt.captain,
                        });
                        captainDetails[captainId].day1Total += score;
                    } else if (item.day === 2) {
                        day2.push({
                            ...item,
                            captain: evt.captain,
                        });
                        captainDetails[captainId].day2Total += score;
                    }
    
                    overall.push({
                        ...item,
                        captain: evt.captain,
                    });
    
                    captainDetails[captainId].overallTotal += score;
    
                    const updatedAt = new Date(evt.scoring.updatedAt);
                    if (
                        !captainDetails[captainId].latestApprovedAt ||
                        updatedAt > captainDetails[captainId].latestApprovedAt
                    ) {
                        captainDetails[captainId].latestApprovedAt = updatedAt;
                    }
                });
            });
    
            const captainsArray = Object.values(captainDetails).sort((a, b) => {
                if (b.overallTotal !== a.overallTotal) {
                    return b.overallTotal - a.overallTotal;
                }
                return new Date(b.latestApprovedAt) - new Date(a.latestApprovedAt); // More recent approved score comes first
            });
    
            setTournamentData({
                day_1: day1,
                day_2: day2,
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
        return dayData.map((data, index) => ({
            boat_name: data.captain?.boatName,
            captain_name: data.captain?.firstName || "Unknown",
            isKept: data.isKept,
            isRelease: data.isRelease,
            species: data.species,
            score: data.score,
        }));
    };

    const day1Data = renderTableData(tournamentData.day_1);
    const day2Data = renderTableData(tournamentData.day_2);

    const ChubCayOverScore = [
        { Header: "Boat Name", accessor: "captainboatName" },
        { Header: "Captain Name", accessor: "captainName" },
        { Header: "Day 1", accessor: "day1Total" },
        { Header: "Day 2", accessor: "day2Total" },
        { Header: "Total score", accessor: "overallTotal" },
    ];

    const formattedCaptainDetails = tournamentData.captainDetails?.map(
        (captainDetail) => ({
            captainboatName: captainDetail.captain?.boatName || "",
            captainName: `${captainDetail.captain?.firstName || ""} ${captainDetail.captain?.lastName || ""
                }`,
            day1Total: captainDetail.day1Total,
            day2Total: captainDetail.day2Total,
            overallTotal: captainDetail.overallTotal,
        })
    );

    return (
        <LeaderboardTable
            tabs={[
                { label: "Overall Score", key: "overall" },
                { label: "Day 1 - 3rd May, 2025", key: "day1" },
                { label: "Day 2 - 4th May, 2025", key: "day2" },
            ]}
            columnsMap={{
                overall: ChubCayOverScore,
                day1: ChubCayDays,
                day2: ChubCayDays,
            }}
            dataMap={{
                overall: formattedCaptainDetails,
                day1: day1Data,
                day2: day2Data,
            }}
            pageType={pageType}
        />
    );
};

export default BurunuBoma;
