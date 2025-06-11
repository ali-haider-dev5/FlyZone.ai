import React, { useState, useEffect } from "react";
import LeaderboardTable from "../LeaderBoardTable";
import { useTranslation } from "react-i18next";
import { useGetAllDayScoringsMutation } from "../../../features/scoring/api";

const DynamicLeaderboard = ({ tournamentId, pageType = "full" }) => {
  const { t } = useTranslation();
  const [fetchScores] = useGetAllDayScoringsMutation();
  const [tournamentData, setTournamentData] = useState({
    captainDetails: [],
  });
  const [days, setDays] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const getScores = async () => {
      try {
        if (tournamentId) {
          const res = await fetchScores({ eventId: tournamentId });

          // console.log("response for scores", res);

          const scores = res?.data?.eventScores || [];

          const allDaysSet = new Set();
          const captainDetails = scores.map((evt) => {
            const captain = evt.captain;
            const dayWiseScore = evt.dayWiseScore || {};
            const overallTotal = evt.totalScore || 0;

            const dailyScores = {};
            Object.entries(dayWiseScore).forEach(([day, score]) => {
              dailyScores[`day${day}Total`] = score;
              allDaysSet.add(Number(day));
            });

            return {
              captain,
              ...dailyScores,
              overallTotal,
            };
          });

          setTournamentData({ captainDetails });
          setDays([...allDaysSet].sort((a, b) => a - b));
        }
      } catch (err) {
        console.error("Failed to fetch scores", err);
      }
    };

    getScores();
  }, [tournamentId, fetchScores]);

  const tabs = [
    { label: "Overall Score", key: "overall" },
    ...days.map((day) => ({
      label: `Day ${day}`,
      key: `day${day}`,
    })),
  ];

  const columnsMap = {
    overall: [
      { Header: "Boat Name", accessor: "captainboatName" },
      { Header: "Captain Name", accessor: "captainName" },

      ...days.map((day) => ({
        Header: `Day ${day}`,
        accessor: `day${day}Total`,
      })),
      { Header: "Total score", accessor: "overallTotal" },
    ],
    ...Object.fromEntries(
      days.map((day) => [
        `day${day}`,
        [
          { Header: "Boat Name", accessor: "captainboatName" },
          { Header: "Captain Name", accessor: "captainName" },

          { Header: ` Points`, accessor: `day${day}Total` },
        ],
      ])
    ),
  };

  const formattedCaptainDetails = tournamentData.captainDetails.map(
    (detail) => {
      const base = {
        captainboatName: detail.captain?.boatName || "",
        captainName: `${detail.captain?.firstName || ""} ${
          detail.captain?.lastName || ""
        }`,
        overallTotal: detail.overallTotal || 0,
      };

      days.forEach((day) => {
        base[`day${day}Total`] = detail[`day${day}Total`] || 0;
      });

      return base;
    }
  );

  const dataMap = {
    overall: showAll
      ? formattedCaptainDetails
      : formattedCaptainDetails.slice(0, 5),
  };

  days.forEach((day) => {
    dataMap[`day${day}`] = showAll
      ? formattedCaptainDetails
      : formattedCaptainDetails.slice(0, 5);
  });

  return (
    <>
      <LeaderboardTable
        tabs={tabs}
        columnsMap={columnsMap}
        dataMap={dataMap}
        pageType={pageType}
        disableManualHeight={!showAll}
      />

      <div className="d-flex justify-content-center">
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className="btn btn-outline-primary learn-more-btnn mt-3"
        >
          {showAll ? t("showLess") : t("loadMore")}
        </button>
      </div>
    </>
  );
};

export default DynamicLeaderboard;
