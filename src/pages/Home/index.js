import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Link } from "react-router-dom";
import { Typewriter } from "../../utils/motion";
import Footer from "../../components/Footer";
import MainNavbar from "../../components/MainNavbar";
import GetService from "../../components/GetService";
import MiniNavbar from "../../components/MiniNavbar";
import Counter from "../../components/Counter";
// Images
import HomeMain from "../../assets/images/HomeMain.png";
import GetStartedButtonArrowImage from "../../assets/images/get-started-btn-arrow.png";
import Start1 from "../../assets/images/start-heo-img-1.png";
import Start2 from "../../assets/images/start-heo-img-2.png";
import Blue from "../../assets/images/blue-marlin.png";
import Correct from "../../assets/correct.svg";
import Table from "../../components/Table";
export default function Home() {
  const [tournament, setTournament] = useState("Blue Marline Cove Wahoo Open");
  const [loading, setLoading] = useState(false);
  const [coveChampionshipData, setCoveChampionshiData] = useState(null);
  const [wahooOpenData, setWahooOpenData] = useState(null);
  const [totalCalcutta, setTotalCalcutta] = useState({
    total_heaviest_10: 0,
    total_daily_heaviest_fish: 0,
    total_daily_aggregate: 0,
    total_overall_heavy_fish: 0,
  });

  const handleDropdownChange = (e) => {
    const value = e.target.options[e.target.selectedIndex].value;
    setTournament(value);
  };
  useEffect(() => {
    getTournamentRecord();
  }, []);
  const dataSortingAndCalculatiing = (sortingAndCalculating) => {
    const getTotalWeightList = calculateTotalWaight(sortingAndCalculating);
    sortingAndCalculating["overall_weight"] = getTotalWeightList;

    for (const key in sortingAndCalculating) {
      const dataSorting = sortingRecordHandler(sortingAndCalculating[key]);
      sortingAndCalculating[key] = dataSorting;
    }

    return sortingAndCalculating;
  };
  const calculateTotalWaight = (data) => {
    const overallWeight = [];

    data.day_1.forEach((day1) => {
      const matchingDay2 = data.day_2.find(
        (day2) => day2.boat_name === day1.boat_name
      );

      const day1Total = day1.total_weight || 0;
      const day2Total = matchingDay2 ? matchingDay2.total_weight || 0 : 0;

      overallWeight.push({
        tournament_category: day1.tournament_category,
        boat_name: day1.boat_name,
        captain_name: day1.captain_name,
        email: day1.email,
        angler_name: day1.angler_name,
        base: day1.base,
        heaviest_10: day1.heaviest_10,
        daily_heaviest_fish: day1.daily_heaviest_fish,
        daily_aggregate: day1.daily_aggregate,
        overall_heavy_fish: day1.overall_heavy_fish,
        day_1_total: parseFloat(day1Total.toFixed(2)),
        day_2_total: parseFloat(day2Total.toFixed(2)),
        total_weight: parseFloat((day1Total + day2Total).toFixed(2)),
      });
    });

    data.day_2.forEach((day2) => {
      const existsInDay1 = data.day_1.find(
        (day1) => day1.boat_name === day2.boat_name
      );
      if (!existsInDay1) {
        overallWeight.push({
          tournament_category: day2.tournament_category,
          boat_name: day2.boat_name,
          captain_name: day2.captain_name,
          email: day2.email,
          angler_name: day2.angler_name,
          base: day2.base,
          heaviest_10: day2.heaviest_10,
          daily_heaviest_fish: day2.daily_heaviest_fish,
          daily_aggregate: day2.daily_aggregate,
          overall_heavy_fish: day2.overall_heavy_fish,
          day_1_total: 0,
          day_2_total: parseFloat(day2.total_weight.toFixed(2)) || 0,
          total_weight: parseFloat(day2.total_weight.toFixed(2)) || 0,
        });
      }
    });

    return overallWeight;
  };

  const sortingRecordHandler = (records) => {
    records.sort((a, b) => b.total_weight - a.total_weight);
    return records;
  };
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

      let total_heaviest_10 = 0;
      let total_daily_heaviest_fish = 0;
      let total_daily_aggregate = 0;
      let total_overall_heavy_fish = 0;

      if (response.data) {
        const wahooOpen = { day_1: [], day_2: [] };
        const coveChampionship = { day_1: [], day_2: [] };

        response.data.forEach((record) => {
          record.heaviest_10 && ++total_heaviest_10;
          record.daily_heaviest_fish && ++total_daily_heaviest_fish;
          record.daily_aggregate && ++total_daily_aggregate;
          record.overall_heavy_fish && ++total_overall_heavy_fish;

          if (record.tournament_category === "Blue Marline Cove Wahoo Open") {
            if (record?.fish_weights.length > 0) {
              for (const fw of record.fish_weights) {
                const day = parseInt(fw.day_number, 10);
                if (isNaN(day) || day < 1 || day > 2) {
                  continue;
                }
                const dayKey = `day_${day}`;

                const totalWeight = fw.fish_weight.reduce((total, r) => {
                  if (r) {
                    return total + parseFloat(r);
                  } else {
                    return total;
                  }
                }, 0);

                const newRecord = {
                  id: record.id,
                  tournament_category: record.tournament_category,
                  boat_name: record.boat_name,
                  captain_name: record.captain_name,
                  email: record.email,
                  angler_name: record.angler_name,
                  fish_weights: fw.fish_weight,
                  base: record.base,
                  heaviest_10: record.heaviest_10,
                  daily_heaviest_fish: record.daily_heaviest_fish,
                  daily_aggregate: record.daily_aggregate,
                  overall_heavy_fish: record.overall_heavy_fish,
                  total_weight: parseFloat(totalWeight.toFixed(2)),
                };

                wahooOpen[dayKey].push(newRecord);
              }
            }
          } else if (
            record.tournament_category === "Blue Marline Cove Championship"
          ) {
            // if (record?.fish_weights.length > 0) {
            //   record.fish_weights.forEach((fw) => {
            //     const day = parseInt(fw.day_number, 10);
            //     const totalWeight = fw.fish_weight.reduce((total, r) => {
            //       if (r) {
            //         return total + parseInt(r);
            //       } else {
            //         return total;
            //       }
            //     }, 0);
            //     const newRecord = {
            //       id: record.id,
            //       tournament_category: record.tournament_category,
            //       boat_name: record.boat_name,
            //       captain_name: record.captain_name,
            //       email: record.email,
            //       angler_name: record.angler_name,
            //       fish_weights: fw.fish_weight,
            //       base: record.base,
            //       heaviest_10: record.heaviest_10,
            //       daily_heaviest_fish: record.daily_heaviest_fish,
            //       daily_aggregate: record.daily_aggregate,
            //       overall_heavy_fish: record.overall_heavy_fish,
            //       total_weight: totalWeight,
            //     };
            //     coveChampionship[`day_${day}`].push(newRecord);
            //   });
            // }
          }
        });

        const sortedWahooOpen = dataSortingAndCalculatiing(wahooOpen);
        setWahooOpenData(sortedWahooOpen);

        // const sortedCoveChampionship =
        //   dataSortingAndCalculatiing(coveChampionship);
        // setCoveChampionshiData(sortedCoveChampionship);
      }

      setTotalCalcutta({
        total_heaviest_10: total_heaviest_10 * 3000,
        total_daily_heaviest_fish: total_daily_heaviest_fish * 3000,
        total_daily_aggregate: total_daily_aggregate * 3000,
        total_overall_heavy_fish: total_overall_heavy_fish * 3000,
      });
    } catch (err) {
      console.log("Error : ", err);
    }

    setLoading(false);
  };
  const touranmentDayRecordsTableColumn = [
    {
      Header: "Boat Name",
      accessor: "boat_name",
    },
    {
      Header: "Captain Name",
      accessor: "captain_name",
    },
    {
      Header: "Fish Weight.1",
      accessor: (row) => row.fish_weights?.[0] || "---",
    },
    {
      Header: "Fish Weight.2",
      accessor: (row) => row.fish_weights?.[1] || "---",
    },
    {
      Header: "Fish Weight.3",
      accessor: (row) => row.fish_weights?.[2] || "---",
    },
    {
      Header: "Fish Weight.4",
      accessor: (row) => row.fish_weights?.[3] || "---",
    },
    {
      Header: "Fish Weight.5",
      accessor: (row) => row.fish_weights?.[4] || "---",
    },
    {
      Header: "Total Weight (lbs)",
      accessor: (row) => row.total_weight || "---",
      id: "total_weight",
      sortType: "basic",
    },
  ];
  return (
    <div>
      <MiniNavbar />
      <MainNavbar />
      {/* Main Section */}
      <div className="main-hero-section">
        <div className="container my-5">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="hero-details-box">
                <h1 className="title">
                  <Typewriter text="Setting New Standards" />
                </h1>
                <h2 className="sub-title">
                  in Sports and Entertainment with AI-Driven Experiences
                </h2>
                <p className="des">
                  Flyzone specializes in delivering IT solutions tailored to the
                  unique needs of the sports and entertainment industry. Our
                  AI-driven solutions enable businesses to improve audience
                  engagement, streamline operations, and strengthen security. By
                  integrating advanced systems and innovative strategies, we
                  help organizations overcome challenges, adapt to change, and
                  achieve growth opportunities in a highly competitive
                  landscape.
                </p>
                <Link to="/events/wahoo">
                  <button className="btn">
                    <span className="me-3">Get Started</span>
                    <img src={GetStartedButtonArrowImage} alt="" />
                  </button>
                </Link>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="img-box">
                <motion.img
                  src={HomeMain}
                  className="main-img"
                  alt="Fish"
                  initial={{ x: "400%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 5,
                    delay: 1,
                  }}
                />
                <motion.img
                  src={Start1}
                  alt="Get Started Buttone Arrow"
                  className="start-1"
                  style={{
                    width: "auto",
                    height: "auto",
                  }}
                  animate={{
                    x: ["0px", "10px", "0px"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src={Start1}
                  alt="Get Started Buttone Arrow"
                  className="start-2"
                  style={{
                    width: "auto",
                    height: "auto",
                  }}
                  animate={{
                    x: ["0px", "10px", "0px"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src={Start2}
                  alt="Get Started Buttone Arrow"
                  className="start-3"
                  style={{
                    width: "auto",
                    height: "auto",
                  }}
                  animate={{
                    x: ["0px", "10px", "0px"],
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="rating-section">
        <div className="container">
          <div className="d-flex justify-content-between text-center flex-column flex-lg-row">
            <div>
              <Counter targetNumber={970} duration={2000} />
              <p>Visitors</p>
            </div>
            <div>
              <Counter targetNumber={30000} duration={2000} />
              <p>Clients</p>
            </div>
            <div>
              <Counter targetNumber={398} duration={2000} />
              <p>Partners</p>
            </div>
            <div>
              <Counter targetNumber={73870} duration={2000} />
              <p>Awards</p>
            </div>
          </div>
        </div>
      </div>
      <div id="carouselExampleDark" class="carousel carousel-dark slide" data-bs-ride="carousel">
        <div class="carousel-indicators  ">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <div className="container d-flex mt-5 flex-column flex-lg-row gap-5 events-inner">
              <div className="hero-left p-5">
                <h1 className="champ-h1 ">Blue Marlin Cove Wahoo Open</h1>

                <p className="hero-p">
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
                  Championship, an exciting series set to bring together top anglers
                  for a competitive and engaging experience. The Wahoo Open will
                  take place from January 16th to 18th, 2025, followed by the
                  Championship on February 13th to 15th, 2025. This tournament
                  promises a thrilling competition, showcasing talent and
                  sportsmanship, while delivering an unforgettable experience for
                  all participants.
                </p>
                <div className="row ">
                  <ul className="list-unstyled text-start d-flex flex-column gap-4">
                    <li className="d-flex align-items-center gap-2">
                      <div className="checkmark-circle">
                        <img src={Correct} alt="" />
                      </div>
                      <strong className="">
                        Thursday, January 16th to 18th 2025
                      </strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" />
                      </div>
                      <strong>Registration and Bag Pick up 4:00PM–6:00PM</strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" />
                      </div>
                      <strong>Captain’s Meeting 6:00PM</strong>
                    </li>
                  </ul>
                </div>
                <Link
                  className="text-decoration-none text-white"
                  to="/tournaments/blue-marlin-cove"
                >
                  <button className="contact-button">More Information</button>
                </Link>
              </div>
              <div className=" d-flex flex-column align-items-center justify-content-center p-2">
                <motion.img
                  src={Blue}
                  alt="fish"
                  width="500"
                  initial={{ x: "100%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 2,
                  }}
                />
              </div>
            </div>
          </div>
          <div class="carousel-item ">
            <div className="container d-flex mt-5 flex-column flex-lg-row gap-5 events-inner">
              <div className="hero-left p-5">
                <h1 className="champ-h1 ">Blue Marlin Cove Wahoo Open</h1>

                <p className="hero-p">
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
                  Championship, an exciting series set to bring together top anglers
                  for a competitive and engaging experience. The Wahoo Open will
                  take place from January 16th to 18th, 2025, followed by the
                  Championship on February 13th to 15th, 2025. This tournament
                  promises a thrilling competition, showcasing talent and
                  sportsmanship, while delivering an unforgettable experience for
                  all participants.
                </p>
                <div className="row ">
                  <ul className="list-unstyled text-start d-flex flex-column gap-4">
                    <li className="d-flex align-items-center gap-2">
                      <div className="checkmark-circle">
                        <img src={Correct} alt="" />
                      </div>
                      <strong className="">
                        Thursday, January 16th to 18th 2025
                      </strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2  ">
                        <img src={Correct} alt="" />
                      </div>
                      <strong>Registration and Bag Pick up 4:00PM–6:00PM</strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2 ">
                        <img src={Correct} alt="" />
                      </div>
                      <strong>Captain’s Meeting 6:00PM</strong>
                    </li>
                  </ul>
                </div>
                <Link
                  className="text-decoration-none text-white"
                  to="/tournaments/blue-marlin-cove"
                >
                  <button className="contact-button">More Information</button>
                </Link>
              </div>
              <div className=" d-flex flex-column align-items-center justify-content-center p-2">
                <motion.img
                  src={Blue}
                  alt="fish"
                  width="500"
                  initial={{ x: "100%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 2,
                  }}
                />
              </div>
            </div>
          </div>
          <div class="carousel-item">
            <div className="container d-flex mt-5 flex-column flex-lg-row gap-5 events-inner">
              <div className="hero-left p-5">
                <h1 className="champ-h1 ">Blue Marlin Cove Wahoo Open</h1>

                <p className="hero-p">
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
                  Championship, an exciting series set to bring together top anglers
                  for a competitive and engaging experience. The Wahoo Open will
                  take place from January 16th to 18th, 2025, followed by the
                  Championship on February 13th to 15th, 2025. This tournament
                  promises a thrilling competition, showcasing talent and
                  sportsmanship, while delivering an unforgettable experience for
                  all participants.
                </p>
                <div className="row ">
                  <ul className="list-unstyled text-start d-flex flex-column gap-4">
                    <li className="d-flex align-items-center gap-2">
                      <div className="checkmark-circle">
                        <img src={Correct} alt="" />
                      </div>
                      <strong className="">
                        Thursday, January 16th to 18th 2025
                      </strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" />
                      </div>
                      <strong>Registration and Bag Pick up 4:00PM–6:00PM</strong>
                    </li>
                    <li className="d-flex align-items-center">
                      <div className="checkmark-circle me-2">
                        <img src={Correct} alt="" />
                      </div>
                      <strong>Captain’s Meeting 6:00PM</strong>
                    </li>
                  </ul>
                </div>
                <Link
                  className="text-decoration-none text-white"
                  to="/tournaments/blue-marlin-cove"
                >
                  <button className="contact-button">More Information</button>
                </Link>
              </div>
              <div className=" d-flex flex-column align-items-center justify-content-center p-2">
                <motion.img
                  src={Blue}
                  alt="fish"
                  width="500"
                  initial={{ x: "100%" }}
                  animate={{ x: "0%" }}
                  transition={{
                    type: "spring",
                    stiffness: 50,
                    damping: 20,
                    duration: 2,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="my-2 filter-row d-flex justify-content-end align-items-center">
          <div className="col-md-3 ms-1">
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
            </select>
          </div>
        </div>
      </div>
      <div className="leaderboard-page">

      {/* Day 1 Table */}
      <div className="table-section ">
        <div className="title">
          Day 1 -
          {tournament === "Blue Marline Cove Wahoo Open"
            ? " 17th January 2025"
            : " 14th February 2025"}
        </div>
        <div className="table-row my-2">
          {tournament === "Blue Marline Cove Wahoo Open" &&
            wahooOpenData?.day_1 && (
              <Table
                columns={touranmentDayRecordsTableColumn}
                data={wahooOpenData?.day_1}
                isEditable={false}
                isDeletable={false}
              />
            )}
          {tournament === "Blue Marline Cove Wahoo Open" &&
            wahooOpenData?.day_1.length === 0 && (
              <div className="empty-table-row text-center">
                The board will be updated during the event day
              </div>
            )}
          {tournament === "Blue Marline Cove Championship" &&
            coveChampionshipData?.day_1 && (
              <Table
                columns={touranmentDayRecordsTableColumn}
                data={coveChampionshipData?.day_1}
                isEditable={false}
                isDeletable={false}
              />
            )}
          {tournament === "Blue Marline Cove Championship" &&
            coveChampionshipData?.day_1.length === 0 && (
              <div className="empty-table-row text-center">
                The board will be updated during the event day
              </div>
            )}
        </div>
      </div>
      {/* Day 2 Table */}
      <div className="table-section ">
        <div className="title">
          Day 2 -
          {tournament === "Blue Marline Cove Wahoo Open"
            ? " 18th January 2025"
            : " 15th February 2025"}
        </div>
        <div className="table-row my-2">
          {tournament === "Blue Marline Cove Wahoo Open" &&
            wahooOpenData?.day_2 && (
              <Table
                columns={touranmentDayRecordsTableColumn}
                data={wahooOpenData?.day_2}
                isEditable={false}
                isDeletable={false}
              />
            )}
          {tournament === "Blue Marline Cove Wahoo Open" &&
            wahooOpenData?.day_2.length === 0 && (
              <div className="empty-table-row text-center">
                The board will be updated during the event day
              </div>
            )}
          {tournament === "Blue Marline Cove Championship" &&
            coveChampionshipData?.day_2 && (
              <Table
                columns={touranmentDayRecordsTableColumn}
                data={coveChampionshipData?.day_2}
                isEditable={false}
                isDeletable={false}
              />
            )}
          {tournament === "Blue Marline Cove Championship" &&
            coveChampionshipData?.day_2.length === 0 && (
              <div className="empty-table-row text-center">
                The board will be updated during the event day
              </div>
            )}
        </div>
      </div>
      </div>

      <GetService />
      <Footer />
    </div>
  );
}
