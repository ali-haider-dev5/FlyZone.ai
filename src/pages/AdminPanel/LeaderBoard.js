import React, { useState, useEffect } from "react";
import "../../assets/css/dashboard.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BiDetail } from "react-icons/bi";
import Select from "../../components/Select";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getTokenFromLocalStorage, IsAdminLoggedIn } from "../../utils/helpers";
import AddRecordModal from "./AddRecord";
import { useGetAllTournamentEventForAdminMutation } from "../../features/tournaments/api";
import { useGetAllRegisterTournamentMutation } from "../../features/Registration/api";
import { registerDummyData } from "../../utils/registerDummyData";

const LeaderBoard = () => {
  const [day, setDay] = useState(1);

  const [loading, setLoading] = useState(false);
  const [tournament, setTournament] = useState("Chub Cay Open 2025");
  const [coveChampionshipData, setCoveChampionshiData] = useState(null);
  const [showTournamentEvent, setShowTournamentEvent] = useState([]);
  const [allwahooOpenData, setAllWahooOpenData] = useState([]);
  const [dayWahooOpenData, setDayWahooOpenData] = useState(null);
  const [dayChampionshipData, setChampionshipData] = useState(null);
  const [dayChubCay, setDayChubCay] = useState(null);
  const [registeredTeam, setRegisteredTeam] = useState([]);
  const [dayChubCayOpen, setDayChubCayOpen] = useState(null);
  const [dayChubCayInvitational, setDayChubCayInvitational] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [getTournamentEventAPI] = useGetAllTournamentEventForAdminMutation();
  const [GetAllRegisterTournament, { isLoading: isFetching }] =
    useGetAllRegisterTournamentMutation();
  const fetchTournamentsEvents = async () => {
    try {
      const response = await getTournamentEventAPI();
      if (response?.data?.tournaments) {
        setShowTournamentEvent(response.data.tournaments);
      } else {
      }
    } catch (err) {}
  };

  const navigate = useNavigate();
  useEffect(() => {
    pageInitialization();
    fetchTournamentsEvents();
  }, []);

  const getTournamentRecord = async (selected) => {
    const findId = showTournamentEvent.find((x) => x?.name === selected.label);
    if (findId) {
      try {
        const response = await GetAllRegisterTournament(findId.id);
        if (response?.data) {
          setRegisteredTeam(response?.data.registeredTeams);
        }
      } catch (err) {
        // toast.error("Something went wrong while fetching data.");
      }
    }
  };

  // useEffect(() => {
  //   getTournamentRecord();
  // }, []);

  const pageInitialization = async () => {
    await checkIsUserLoggedIn();
    await getTournamentRecord();
  };

  const checkIsUserLoggedIn = async () => {
    const tokenValidation = await getTokenFromLocalStorage();
    if (!tokenValidation.token) {
      localStorage.clear();
      navigate("/login");
    }

    const isAdmin = await IsAdminLoggedIn();
    if (!isAdmin) {
      navigate("/");
    }
  };

  // const getTournamentRecord = async () => {
  //   setLoading(true)
  //   try {
  //     if (registerDummyData) {
  //       const wahooOpen = { day_1: [], day_2: [] };
  //       const Championship = { day_1: [], day_2: [] };

  //       // Create an object to store Chub Cay tournament data dynamically
  //       const chubCayData = {
  //         "Chub Cay Classic 2025": [],
  //         "Chub Cay Open 2025": [],
  //         "Chub Cay Invitational 2025": [],
  //       };

  //       registerDummyData.forEach((record) => {
  //         if (record.tournament_category === "Blue Marline Cove Wahoo Open") {
  //           const data = {
  //             id: record.id,
  //             email: record.email,
  //             team_name: record.team_name,
  //             boat_name: record.boat_name,
  //             captain_name: record.captain_name,
  //             fish_weights_id: null,
  //             fish_weights: [],
  //           };

  //           // Create copies for Day 1 and Day 2
  //           let d1 = { ...data };
  //           let d2 = { ...data };

  //           // Iterate through fish_weights and assign based on day_number
  //           record.fish_weights.forEach((fw) => {
  //             const day = parseInt(fw.day_number, 10);
  //             if (day === 1) {
  //               d1.fish_weights = fw.fish_weight;
  //               d1.fish_weights_id = fw.id;
  //             }
  //             if (day === 2) {
  //               d2.fish_weights = fw.fish_weight;
  //               d2.fish_weights_id = fw.id;
  //             }
  //           });

  //           // Push the correct records
  //           wahooOpen.day_1.push(d1);
  //           wahooOpen.day_2.push(d2);
  //         }

  //         if (record.tournament_category === "Blue Marline Cove Championship") {
  //           const data = {
  //             id: record.id,
  //             email: record.email,
  //             team_name: record.team_name,
  //             boat_name: record.boat_name,
  //             captain_name: record.captain_name,
  //             fish_weights_id: null,
  //             fish_weights: [],
  //           };

  //           // Create copies for Day 1 and Day 2
  //           let d1 = { ...data };
  //           let d2 = { ...data };

  //           // Iterate through fish_weights and assign based on day_number
  //           record.fish_weights.forEach((fw) => {
  //             const day = parseInt(fw.day_number, 10);
  //             if (day === 1) {
  //               d1.fish_weights = fw.fish_weight;
  //               d1.fish_weights_id = fw.id;
  //             }
  //             if (day === 2) {
  //               d2.fish_weights = fw.fish_weight;
  //               d2.fish_weights_id = fw.id;
  //             }
  //           });

  //           // Push the correct records
  //           Championship.day_1.push(d1);
  //           Championship.day_2.push(d2);
  //         }

  //         // Handle Chub Cay tournaments dynamically
  //         else if (chubCayData.hasOwnProperty(record.tournament_category)) {
  //           chubCayData[record.tournament_category].push({
  //             id: record.id,
  //             email: record.email,
  //             tournament_category: record.tournament_category,
  //             team_name: record.team_name,
  //             boat_name: record.boat_name,
  //             captain_name: record.captain_name,
  //             fish_weights: record.fish_weights || [],
  //             fish_weights_id: null,
  //             day: day,
  //           });
  //         }
  //       });

  //       // Update state dynamically
  //       setAllWahooOpenData(wahooOpen);
  //       setDayWahooOpenData(wahooOpen?.day_1);
  //       setCoveChampionshiData(Championship);
  //       setChampionshipData(Championship?.day_1);
  //       setDayChubCay(chubCayData["Chub Cay Classic 2025"]);
  //       setDayChubCayOpen(chubCayData["Chub Cay Open 2025"]);
  //       setDayChubCayInvitational(chubCayData["Chub Cay Invitational 2025"]);
  //     }
  //   } catch (err) {
  //     console.error("Error fetching data:", err);
  //   }
  //   finally {
  //     setLoading(false)
  //   }
  // };

  const addTournamentScoreHanlder = async (row) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  };

  const editTournamentScoreHanlder = (row) => {
    setSelectedRow(row);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const handleDropdownChange = (e) => {
    const value = e.target.options[e.target.selectedIndex].value;
    const name = e.target.name;

    if (name === "day") {
      setDay(value);
      if (tournament === "Blue Marline Cove Wahoo Open") {
        setDayWahooOpenData(allwahooOpenData[`day_${value}`]);
      }
      if (tournament === "Blue Marline Cove Championship") {
        setChampionshipData(coveChampionshipData[`day_${value}`]);
      }
    }
    if (name === "touranment") {
      setTournament(value);
    }
  };

  const tournamentDays = {
    "Blue Marline Cove Wahoo Open": [
      { value: "1", label: "Day 1 - 17th January 2025" },
      { value: "2", label: "Day 2 - 18th January 2025" },
    ],
    "Blue Marline Cove Championship": [
      { value: "1", label: "Day 1 - 14th February 2025" },
      { value: "2", label: "Day 2 - 15th February 2025" },
    ],
  };

  const tournamentEvent = showTournamentEvent.map((x) => {
    return {
      value: x.name,
      label: x.name,
    };
  });

  return (
    <>
      <ToastContainer />
      <div>
        {/* Top Header */}
        <div className="header mt-4">
          <div className="header-row">
            <h1>Leaderboard</h1>
          </div>
        </div>
        {/* Body */}
        <div className="content-section">
          <div className="d-flex justify-content-end filter-row w-100 gap-1">
            <Select
              options={tournamentEvent}
              defaultValue={tournamentEvent[5] || "Burna"}
              width="300px"
              placeholder="Select Tournament"
              onChange={getTournamentRecord}
              value={tournamentEvent.find(
                (option) => option.name === tournament
              )}
            />
            {tournament === "Blue Marline Cove Wahoo Open" ||
            tournament === "Blue Marline Cove Championship" ? (
              <div className="col-md-auto">
                <select
                  id="dropdown"
                  className="form-select custom-select"
                  onChange={handleDropdownChange}
                  name="day"
                  value={day}
                >
                  {tournamentDays[tournament]?.map((dayOption) => (
                    <option key={dayOption.value} value={dayOption.value}>
                      {dayOption.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
            {/* 
            <div className="col-md-auto ms-1">
              <select
                id="dropdown"
                className="form-select custom-select"
                onChange={handleDropdownChange}
                name="touranment"
                value={tournament}
              >
                <option value="Chub Cay Open 2025">Chub Cay Open</option>
                <option value="Chub Cay Classic 2025">Chub Cay Classic</option>
                <option value="Chub Cay Invitational 2025">
                  Chub Cay Invitational
                </option>
                <option value="Blue Marline Cove Wahoo Open">
                  Blue Marline Cove Wahoo Open
                </option>
                <option value="Blue Marline Cove Championship">
                  Blue Marline Cove Championship
                </option>
              </select>
            </div> */}
          </div>

          <div className="leader_board_table_container">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">No</th>
                  <th scope="col">Boat Name</th>
                  <th scope="col">Captain Name</th>
                  {tournament === "Blue Marline Cove Wahoo Open" && (
                    <>
                      <th scope="col">Fish Weight 1 (lbs)</th>
                      <th scope="col">Fish Weight 2 (lbs)</th>
                      <th scope="col">Fish Weight 3 (lbs)</th>
                      <th scope="col">Fish Weight 4 (lbs)</th>
                      <th scope="col">Fish Weight 5 (lbs)</th>
                    </>
                  )}
                  {tournament === "Blue Marline Cove Championship" && (
                    <>
                      <th scope="col">Fish Weight 1 (lbs)</th>
                      <th scope="col">Fish Weight 2 (lbs)</th>
                      <th scope="col">Fish Weight 3 (lbs)</th>
                      <th scope="col">Fish Weight 4 (lbs)</th>
                      <th scope="col">Fish Weight 5 (lbs)</th>
                    </>
                  )}
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="9" className="text-center  p-4">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  <>
                    {(tournament === "Blue Marline Cove Wahoo Open"
                      ? dayWahooOpenData
                      : tournament === "Blue Marline Cove Championship"
                      ? dayChampionshipData
                      : tournament === "Chub Cay Classic 2025"
                      ? dayChubCay
                      : tournament === "Chub Cay Open 2025"
                      ? dayChubCayOpen
                      : tournament === "Chub Cay Invitational 2025"
                      ? dayChubCayInvitational
                      : []
                    )?.length === 0 ? (
                      <tr>
                        <td colSpan="9" className="text-center  p-4">
                          <strong>No Data Found</strong>
                        </td>
                      </tr>
                    ) : (
                      <>
                        {/* Render Blue Marline Cove Wahoo Open tournament data */}
                        {tournament === "Blue Marline Cove Wahoo Open" &&
                          dayWahooOpenData?.map((record, index) => (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>
                              <td>{record.boat_name}</td>
                              <td>{record.captain_name}</td>
                              <td>{record.fish_weights[0] || "----"}</td>
                              <td>{record.fish_weights[1] || "----"}</td>
                              <td>{record.fish_weights[2] || "----"}</td>
                              <td>{record.fish_weights[3] || "----"}</td>
                              <td>{record.fish_weights[4] || "----"}</td>
                              <td className="image-pointer">
                                {record.fish_weights.length > 0 ? (
                                  <FaRegEdit
                                    onClick={() =>
                                      editTournamentScoreHanlder(record)
                                    }
                                    className="fs-3 text-success"
                                  />
                                ) : (
                                  <IoIosAddCircleOutline
                                    onClick={() =>
                                      addTournamentScoreHanlder(record)
                                    }
                                    className="fs-3 text-success"
                                  />
                                )}
                              </td>
                            </tr>
                          ))}

                        {/* {tournament === "Blue Marline Cove Championship" &&
                          dayChampionshipData?.map((record, index) => (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>
                              <td>{record.boat_name}</td>
                              <td>{record.captain_name}</td>
                              <td>{record.fish_weights[0] || "----"}</td>
                              <td>{record.fish_weights[1] || "----"}</td>
                              <td>{record.fish_weights[2] || "----"}</td>
                              <td>{record.fish_weights[3] || "----"}</td>
                              <td>{record.fish_weights[4] || "----"}</td>
                              <td className="image-pointer">
                                {record.fish_weights.length > 0 ? (
                                  <FaRegEdit
                                    onClick={() =>
                                      editTournamentScoreHanlder(record)
                                    }
                                    className="fs-3 text-success"
                                  />
                                ) : (
                                  <IoIosAddCircleOutline
                                    onClick={() =>
                                      addTournamentScoreHanlder(record)
                                    }
                                    className="fs-3 text-success"
                                  />
                                )}
                              </td>
                            </tr>
                          ))}

                        {tournament === "Blue Marline Cove Championship" &&
                          dayChampionshipData?.map((record, index) => (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>
                              <td>{record.boat_name}</td>
                              <td>{record.captain_name}</td>
                              <td>{record.fish_weights[0] || "----"}</td>
                              <td>{record.fish_weights[1] || "----"}</td>
                              <td>{record.fish_weights[2] || "----"}</td>
                              <td>{record.fish_weights[3] || "----"}</td>
                              <td>{record.fish_weights[4] || "----"}</td>
                              <td className="image-pointer">
                                {record.fish_weights.length > 0 ? (
                                  <FaRegEdit
                                    onClick={() =>
                                      editTournamentScoreHanlder(record)
                                    }
                                    className="fs-3 text-success"
                                  />
                                ) : (
                                  <IoIosAddCircleOutline
                                    onClick={() =>
                                      addTournamentScoreHanlder(record)
                                    }
                                    className="fs-3 text-success"
                                  />
                                )}
                              </td>
                            </tr>
                          ))} */}

                        {/* Render Chub Cay tournament data */}
                        {registeredTeam?.map((record, index) => {
                          console.log("Rendering record:", record); // 🔍 Logs each team record

                          return (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>
                              <td>{record?.captain?.boatName || "N/A"}</td>
                              <td>{record.captain.firstName}</td>
                              <td className="image-pointer">
                                <BiDetail
                                  onClick={() =>
                                    navigate("/admin-dashboard/detail", {
                                      state: {
                                        eventId: record?.scoring?._id,
                                      },
                                    })
                                  }
                                  className="fs-3"
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <AddRecordModal
        show={isModalOpen}
        day={day}
        boatName={selectedRow?.boat_name}
        captainName={selectedRow?.captain_name}
        selectedRow={selectedRow}
        isEditMode={isEditMode}
        tournamentName={tournament}
        onSave={getTournamentRecord}
        onClose={() => {
          setIsEditMode(false);
          setIsModalOpen(false);
          setSelectedRow(null);
          // await getTournamentRecord();
        }}
      />
    </>
  );
};

export default LeaderBoard;
