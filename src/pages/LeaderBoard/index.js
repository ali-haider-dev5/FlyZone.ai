import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "../../components/Footer";
import MainNavbar from "../../components/MainNavbar";
import MiniNavbar from "../../components/MiniNavbar";
import WahooOpenLeaderBoard from "../../components/LeaderBoard/BlueMarlineCoveWahooOpen";
import ChampionshipLeaderBoard from "../../components/LeaderBoard/BlueMarlineChampionship";
import ChubClayClassicLeaderBoard from "../../components/LeaderBoard/ChubClayClassic";
import ChubClayOpen from "../../components/LeaderBoard/ChubClayOpen";
import ChubClayInvitational from "../../components/LeaderBoard/ChubClayInvitational";
import BannerBg from '../../assets/images/banner-background.svg';
import MeatFishMania from '../../assets/images/west-end-meatfish-mania_large.svg';
import MeatFishMadness from '../../assets/images/west_end_meatfish_madness.svg';


const LeaderBoard = ({footer}) => {
  const [tournament, setTournament] = useState("Blue Marline Cove Wahoo Open");
  const [blueMarlineCoveWahooOpen, setBlueMarlineCoveWahooOpen] = useState([]);
  const [blueMarlineCoveChampionship, setBlueMarlineCoveChampionship] =useState([]);
  const [chubClayClassic, setChubClayClassic] = useState([]);
  const [chubClayOpen, setChubClayOpen] = useState([]);
  const [chubClayInvitational, setChubClayInvitational] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getTournamentRecord();
  }, [tournament]);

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
          setBlueMarlineCoveChampionship(getChampionship);
        }
        const getChubClayClassic = response.data.filter(
          (record) => record.tournament_category === "Chub Cay Classic"
        );
        if (getChubClayClassic.length > 0) {
          setChubClayClassic(getChubClayClassic);
        }
        const getChubClayOpen = response.data.filter(
          (record) => record.tournament_category === "Chub Cay Open"
        );
        if (getChubClayClassic.length > 0) {
          setChubClayOpen(getChubClayOpen);
        }
        const getChubClayInvitational = response.data.filter(
          (record) => record.tournament_category === "Chub Cay Invitational"
        );
        if (getChubClayClassic.length > 0) {
          chubClayInvitational(chubClayInvitational);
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
  // console.log(chubClayClassic.map(x => x.fish_weights),"ddd")  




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
                  <option value="Chub Clay Open">Chub Clay Open</option>
                  <option value="Chub Clay Invitations">Chub Clay Invitational</option>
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
           {!loading && tournament == "Chub Clay Open" && (
            <ChubClayOpen chubClayClassic={chubClayOpen} />
          )}
            {!loading && tournament == "Chub Clay Invitational" && (
            <ChubClayInvitational chubClayClassic={chubClayInvitational} />
          )}
        </div>
      </section>
      <p className="leaderboard_para">
        All payouts are unofficial. Displayed payouts may change throughout the
        tournament and may not reflect final amounts.
      </p>
      <div className="container mb-5">
      <div className="row">
        <div className="col-lg-6 col-md-12" >
          <div className="first-banner">
            <div>
            <img src={MeatFishMania} alt="no-svg" />
            </div>
            <div className="d-flex flex-column info-event align-items-end gap-1">
               <h4>Happening From</h4>
               <span>May 8th to 10th, 2025</span>
               <button className="btn btn-white mt-2" ><a href="/tournaments/west-end-meatfish-mania" style={{ textDecoration: "none" }}>Learn More</a></button>

              </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12">
          <div className="first-banner">
            <div>
            <img src={MeatFishMadness} alt="no-svg" />
            </div>
            <div className="d-flex flex-column info-event align-items-end gap-1">
               <h4>Happening From</h4>
               <span>April 24th to  26th, 2025</span>
               <button className="btn btn-white mt-2" ><a href="/tournaments/west-end-meatfish-madness" style={{ textDecoration: "none" }}>Learn More</a></button>

              </div>
          </div>
        </div>
        </div>
        </div>
      {footer  ? ""  : <Footer />} 
    </>
  );
};

export default LeaderBoard;
