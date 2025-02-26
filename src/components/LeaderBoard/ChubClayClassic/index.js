import React, { useEffect } from "react";

const ChubClayClassicLeaderBoard = ({ chubClayClassic }) => {
  useEffect(() => {
    leaderBoardDataHandler();
  }, []);

  const leaderBoardDataHandler = () => {
    console.log("chubClayClassic : ", chubClayClassic);
  };

  return <div>No Record Found.</div>;
};

export default ChubClayClassicLeaderBoard;
