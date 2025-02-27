import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "../../components/Footer";
import MainNavbar from "../../components/MainNavbar";
import MiniNavbar from "../../components/MiniNavbar";
import WahooOpenLeaderBoard from "../../components/LeaderBoard/BlueMarlineCoveWahooOpen";
import ChampionshipLeaderBoard from "../../components/LeaderBoard/BlueMarlineChampionship";
import ChubClayClassicLeaderBoard from "../../components/LeaderBoard/ChubClayClassic";

const LeaderBoard = () => {
  const [tournament, setTournament] = useState("Blue Marline Cove Wahoo Open");
  const [blueMarlineCoveWahooOpen, setBlueMarlineCoveWahooOpen] = useState([]);
  const [blueMarlineCoveChampionship, setBlueMarlineCoveChampionship] =
    useState([]);
  const [chubClayClassic, setChubClayClassic] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getTournamentRecord();
  }, []);

  const getTournamentRecord = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        "https://flyzone.ai/flyzone_laravel/api/tournaments",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data) {
        const getWahooOpen = response.data.filter(
          (record) =>
            record.tournament_category === "Blue Marline Cove Wahoo Open"
        );
        if (getWahooOpen.length > 0) {
          setBlueMarlineCoveWahooOpen(getWahooOpen);
        }

        const getChampionship = response.data.filter(
          (record) =>
            record.tournament_category === "Blue Marline Cove Championship"
        );
        if (getChampionship.length > 0) {
          setBlueMarlineCoveChampionship(getWahooOpen);
        }

        const getChubClayClassic = response.data.filter(
          (record) => record.tournament_category === "Chub Clay Classid"
        );
        if (getChubClayClassic.length > 0) {
          setChubClayClassic(getWahooOpen);
        }
      }
    } catch (err) {
      console.log("Error : ", err);
    }

    setLoading(false);
  };

  const handleDropdownChange = (e) => {
    const value = e.target.options[e.target.selectedIndex].value;
    setTournament(value);
  };

  return (
    <>
      <div className="fixed-navbar">
        <MiniNavbar />
        <MainNavbar />
      </div>
      <section className="leaderboard-page layout-space">
        <div className="container">
          <div className="row">
            <div className="my-2 filter-row d-flex justify-content-end align-items-center">
              <div>
                <select
                  id="dropdown"
                  className="form-select custom-select"
                  onChange={handleDropdownChange}
                  name="touranment"
                  value={tournament}
                >
                  <option value="Blue Marline Cove Wahoo Open">
                    Blue Marline Cove Wahoo Open
                  </option>
                  <option value="Blue Marline Cove Championship">
                    Blue Marline Cove Championship
                  </option>
                  <option value="Chub Clay Classic">Chub Clay Classic</option>
                </select>
              </div>
            </div>
          </div>

          {loading && (
            <div className="loader-container">
              <div className="loader"></div>
            </div>
          )}

          {!loading && tournament == "Blue Marline Cove Wahoo Open" && (
            <WahooOpenLeaderBoard
              blueMarlineCovewahooOpen={blueMarlineCoveWahooOpen}
            />
          )}

          {!loading && tournament == "Blue Marline Cove Championship" && (
            <ChampionshipLeaderBoard
              blueMarlineChampionSip={blueMarlineCoveChampionship}
            />
          )}

          {!loading && tournament == "Chub Clay Classic" && (
            <ChubClayClassicLeaderBoard chubClayClassic={chubClayClassic} />
          )}
        </div>
      </section>
      <p className="leaderboard_para">
        All payouts are unofficial. Displayed payouts may change throughout the
        tournament and may not reflect final amounts.
      </p>
      <Footer />
    </>
  );
};

export default LeaderBoard;
