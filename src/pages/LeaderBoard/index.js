import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
//component
import Footer from "../../components/Footer";
import MainNavbar from "../../components/MainNavbar";
import MiniNavbar from "../../components/MiniNavbar";
import WahooOpenLeaderBoard from "../../components/LeaderBoard/BlueMarlineCoveWahooOpen";
import ChampionshipLeaderBoard from "../../components/LeaderBoard/BlueMarlineChampionship";
import ChubClayClassicLeaderBoard from "../../components/LeaderBoard/ChubClayClassic";
import ChubClayOpen from "../../components/LeaderBoard/ChubClayOpen";
import ChubClayInvitational from "../../components/LeaderBoard/ChubClayInvitational";
//images
import BannerBg from "../../assets/images/banner-background.svg";
import MeatFishMania from "../../assets/images/west-end-meatfish-mania_large.svg";
import MeatFishMadness from "../../assets/images/west_end_meatfish_madness.svg";

const LeaderBoard = ({ footer, show,label }) => {
  const navigate = useNavigate();
  const [tournament, setTournament] = useState("Blue Marline Cove Wahoo Open");
  const [blueMarlineCoveWahooOpen, setBlueMarlineCoveWahooOpen] = useState([]);
  const [blueMarlineCoveChampionship, setBlueMarlineCoveChampionship] =
    useState([]);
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
        console.log(getChubClayInvitational,"getChubClayInvitational")
        if (getChubClayInvitational.length > 0) {
          setChubClayInvitational(getChubClayInvitational);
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
  const tournaments = [
    {
      id: "meatfish-mania",
      image: MeatFishMania,
      date: "May 8th to 10th, 2025",
      isRegistrationOpen: false, // Set to false if registration is closed
    },
    {
      id: "meatfish-madness",
      image: MeatFishMadness,
      date: "April 24th to 26th, 2025",
      isRegistrationOpen: false, // Registration closed
    },
  ];

  const TournamentCard = ({ image, date, link, isRegistrationOpen, tournamentType }) => {

    const getEventId = () => {
      if (tournamentType === "meatfish-mania") return 3;
      if (tournamentType === "meatfish-madness") return 2;
      return "defaultWestEnd";
    };

    const eventId = getEventId();

    return (
      <div className="col-lg-6 col-md-12">
        <div className="first-banner" onClick={(e) => {
          if (!isRegistrationOpen) return; // Prevent navigation if registration is closed
          navigate(link);
        }}>
          <div>
            <img src={image} alt="Tournament Banner" />
          </div>
          <div className="d-flex flex-column info-event align-items-end gap-1">
            <h4>Happening From</h4>
            <span>{date}</span>
            <span className="d-flex gap-2">
              <button
                className="btn btn-white mt-2"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`${link}`);
                }}
              >
                Learn More
              </button>
              <button
                className="btn btn-black mt-2"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isRegistrationOpen) {
                    navigate(`/west-end-meat/register/${eventId}`);
                  }
                }}
                disabled={!isRegistrationOpen}
              >
                {isRegistrationOpen ? "Register Now" : "Registration Closed"}
              </button>
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="fixed-navbar">
        <MiniNavbar />
        <MainNavbar />
      </div>
       {label && <p className="leaderboard-p text-center">{tournament}</p> } 
      <section className={`leaderboard-page ${label ? "" : "layout-space"}`}>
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
                  <option value="Chub Clay Invitations">
                    Chub Clay Invitational
                  </option>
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
          {!loading && tournament == "Chub Clay Invitations" && (
            <ChubClayInvitational chubClayClassic={chubClayInvitational} />
          )}
        </div>
      </section>
      <p className="leaderboard_para">
        All payouts are unofficial. Displayed payouts may change throughout the
        tournament and may not reflect final amounts.
      </p>
      {show ? (
        ""
      ) : (
        <>
          {" "}
      
          <div className="container mb-5">
          <div className="text-center mb-3"><b>See what’s coming next in FlyZone Fishing world:</b></div>
            <div className="row">
              {tournaments.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  image={tournament.image}
                  date={tournament.date}
                  link={`/tournaments/west-end-${tournament.id}`}
                  isRegistrationOpen={tournament.isRegistrationOpen}
                />
              ))}
            </div>
          </div>{" "}
        </>
      )}
      {show ? "" : <Footer />}
    </>
  );
};

export default LeaderBoard;
