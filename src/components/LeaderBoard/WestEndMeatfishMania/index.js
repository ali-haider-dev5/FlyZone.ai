import React, { useState, useEffect } from "react";
import LeaderboardTable from "../LeaderBoardTable";

const WestEndMeatfishMania = ({ event, pageType = "full" }) => {
    const [tournamentData, setTournamentData] = useState({
        day_1: [],
        day_2: [],
        over_all: [],
        captainDetails: [],
    });
    console.log('here the west end meat', event);

    useEffect(() => {
        if (event && event.length) {
            let day1 = [];
            let day2 = [];
            let overall = [];
            let captainDetails = {};

            event.forEach((evt) => {
                const scooringData = evt?.scoring?.scooring || [];

                if (!captainDetails[evt?.captain?.id]) {
                    captainDetails[evt?.captain?.id] = {
                        captain: evt.captain,
                        day1Total: 0,
                        day2Total: 0,
                        overallTotal: 0,
                    };
                }

                scooringData.forEach((item) => {
                    if (item.day === 1) {
                        day1.push({
                            ...item,
                            captain: evt.captain,
                        });

                        captainDetails[evt?.captain?.id].day1Total += item.score;
                    } else if (item.day === 2) {
                        day2.push({
                            ...item,
                            captain: evt.captain,
                        });

                        captainDetails[evt?.captain?.id].day2Total += item.score;
                    }

                    overall.push({
                        ...item,
                        captain: evt.captain,
                    });

                    captainDetails[evt?.captain?.id].overallTotal += item.score;
                });
            });

            const captainsArray = Object.values(captainDetails);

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
                { label: "Day 1 - 9th May, 2025", key: "day1" },
                { label: "Day 2 - 10th May, 2025", key: "day2" },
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

export default WestEndMeatfishMania;
