import React, { useState, useEffect } from "react";
import "../../assets/css/dashboard.css";
import axios, { all } from "axios";
import DashboardLayout from "../../components/DashboardLayout";
import PlusIcon from "../../assets/images/plus.png";
import EditIcon from "../../assets/images/editIcon.png";
import { useNavigate } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { getTokenFromLocalStorage } from "../../utils/helpers";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddRecordModal from "./AddRecord";
import EditRecordModal from "./editModel";
import CustomDeleteModal from "./deleteModel";
import { backOut } from "framer-motion";
import { caption, rect, tr } from "framer-motion/client";
import AddChubRecordModal from "./AddChubRecord";

const LeaderBoard = () => {
  const [day, setDay] = useState(1);
  const [loading, setLoading] = useState(true);
  const [tournament, setTournament] = useState("Blue Marline Cove Wahoo Open");
  const [coveChampionshipData, setCoveChampionshiData] = useState(null);
  const [allwahooOpenData, setAllWahooOpenData] = useState(null);
  const [dayWahooOpenData, setDayWahooOpenData] = useState(null);
  const [dayChubCay, setDayChubCay] = useState(null);
  const [allChubCay, setAllChubCay] = useState(null);
  const [dayChubCayOpen, setDayChubCayOpen] = useState(null);
  const [allChubCayOpen, setAllChubCayOpen] = useState(null);
  const [dayChubCayInvitational, setDayChubCayInvitational] = useState(null);
  const [allChubCayInvitational, setAllChubCayInvitational] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChubModalOpen, setIsChubModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    pageInitialization();
  }, []);

  const pageInitialization = async () => {
    // await checkIsUserLoggedIn();
    await getTournamentRecord();
  };

  const checkIsUserLoggedIn = async () => {
    const tokenValidation = await getTokenFromLocalStorage();
    if (!tokenValidation.token) {
      localStorage.clear();
      navigate("/login");
    }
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
      console.log(response,"response")

      if (response.data) {
        const wahooOpen = { day_1: [], day_2: [] };
        const chubcay = { day_1: [], day_2: [] };
        const chubcayOpen = { day_1: [], day_2: [] };
        const chubcayInvitational = { day_1: [], day_2: [] };




        response.data.forEach(async (record) => {
          if (record.tournament_category === "Blue Marline Cove Wahoo Open") {
            const data = {
              id: record.id,
              email: record.email,
              team_name: record.team_name,
              boat_name: record.boat_name,
              captain_name: record.captain_name,
              fish_weights: [],
              fish_weights_id: null,
            };

            if (record.fish_weights.length > 0) {
              let d1 = { ...data };
              let d2 = { ...data };

              record.fish_weights.forEach((fw) => {
                const day = parseInt(fw.day_number, 10);

                if (day === 1) {
                  d1 = {
                    ...d1,
                    fish_weights: fw.fish_weight,
                    fish_weights_id: fw.id,
                  };
                }

                if (day === 2) {
                  d2 = {
                    ...d2,
                    fish_weights: fw.fish_weight,
                    fish_weights_id: fw.id,
                  };
                }
              });

              wahooOpen.day_1.push(d1);
              wahooOpen.day_2.push(d2);
            } else {
              wahooOpen.day_1.push(data);
              wahooOpen.day_2.push(data);
            }
          } else if (
            record.tournament_category === "Blue Marline Cove Championship"
          ) {
          }
          else if (record.tournament_category === "Chub Cay Classic") {
            const data = {
              id: record.id,
              email: record.email,
              team_name: record.team_name,
              boat_name: record.boat_name,
              captain_name: record.captain_name,
              fish_weights: [],
              fish_weights_id: null,
            };

            if (record.fish_weights.length > 0) {
              let d1 = { ...data };
              let d2 = { ...data };

              record.fish_weights.forEach((fw) => {
                const day = parseInt(fw.day_number, 10);

                if (day === 1) {
                  d1 = {
                    ...d1,
                    day_number: fw.day_number,
                    fish_type: fw.fish_type,
                    hook_up_time: fw.hook_up_time,
                    catch_up_time: fw.catch_up_time,
                    fish_weights_id: fw.id,
                  };
                }

                if (day === 2) {
                  d2 = {
                    ...d2,
                    day_number: fw.day_number,
                    fish_type: fw.fish_type,
                    hook_up_time: fw.hook_up_time,
                    catch_up_time: fw.catch_up_time,
                    fish_weights_id: fw.id,
                  };
                }
              });

              chubcay.day_1.push(d1);
              chubcay.day_2.push(d2);
            } else {
              chubcay.day_1.push(data);
              chubcay.day_2.push(data);
            }
          }

          else if (record.tournament_category === "Chub Cay Open") {
            const data = {
              id: record.id,
              email: record.email,
              team_name: record.team_name,
              boat_name: record.boat_name,
              captain_name: record.captain_name,
              fish_weights: [],
              fish_weights_id: null,
            };

            if (record.fish_weights.length > 0) {
              let d1 = { ...data };
              let d2 = { ...data };

              record.fish_weights.forEach((fw) => {
                const day = parseInt(fw.day_number, 10);

                if (day === 1) {
                  d1 = {
                    ...d1,
                    day_number: fw.day_number,
                    fish_type: fw.fish_type,
                    hook_up_time: fw.hook_up_time,
                    catch_up_time: fw.catch_up_time,
                    fish_weights_id: fw.id,
                  };
                }

                if (day === 2) {
                  d2 = {
                    ...d2,
                    day_number: fw.day_number,
                    fish_type: fw.fish_type,
                    hook_up_time: fw.hook_up_time,
                    catch_up_time: fw.catch_up_time,
                    fish_weights_id: fw.id,
                  };
                }
              });

              chubcayOpen.day_1.push(d1);
              chubcayOpen.day_2.push(d2);
            } else {
              chubcayOpen.day_1.push(data);
              chubcayOpen.day_2.push(data);
            }
          }
          else if (record.tournament_category === "Chub Cay Invitational") {
            const data = {
              id: record.id,
              email: record.email,
              team_name: record.team_name,
              boat_name: record.boat_name,
              captain_name: record.captain_name,
              fish_weights: [],
              fish_weights_id: null,
            };

            if (record.fish_weights.length > 0) {
              let d1 = { ...data };
              let d2 = { ...data };

              record.fish_weights.forEach((fw) => {
                const day = parseInt(fw.day_number, 10);

                if (day === 1) {
                  d1 = {
                    ...d1,
                    day_number: fw.day_number,
                    fish_type: fw.fish_type,
                    hook_up_time: fw.hook_up_time,
                    catch_up_time: fw.catch_up_time,
                    fish_weights_id: fw.id,
                  };
                }

                if (day === 2) {
                  d2 = {
                    ...d2,
                    day_number: fw.day_number,
                    fish_type: fw.fish_type,
                    hook_up_time: fw.hook_up_time,
                    catch_up_time: fw.catch_up_time,
                    fish_weights_id: fw.id,
                  };
                }
              });

              chubcayInvitational.day_1.push(d1);
              chubcayInvitational.day_2.push(d2);
            } else {
              chubcayInvitational.day_1.push(data);
              chubcayInvitational.day_2.push(data);
            }
          }
        });

        setAllWahooOpenData(wahooOpen);
        setAllChubCay(chubcay)
        setDayChubCay(chubcay?.day_1)
        setAllChubCayInvitational(chubcayInvitational)
        setDayChubCayInvitational(chubcayInvitational?.day_1)
        setAllChubCayOpen(chubcayOpen)
        setDayChubCayOpen(chubcayOpen?.day_1)
        setDayWahooOpenData(wahooOpen?.day_1);
      }
    } catch (err) {
      console.log("Error : ", err);
    }

    setLoading(false);
  };

  const addTournamentScoreHanlder = async (row) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  };

  const addChubCay = async (row) => {
    setSelectedRow(row);
    setIsChubModalOpen(true);
    setIsEditMode(false);

  };
  const editChubCay = async (row) => {
    setSelectedRow(row);
    setIsChubModalOpen(true);
    setIsEditMode(true);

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
      }
      if (tournament === "Chub Cay Classic") {
        setDayChubCay(allChubCay[`day_${value}`] || []);
      }
      if (tournament === "Chub Cay Open") {
        setDayChubCayOpen(allChubCayOpen[`day_${value}`] || []);
      }
      if (tournament === "Chub Cay Invitational") {
        setDayChubCayInvitational(allChubCayInvitational[`day_${value}`] || []);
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
    "Chub Cay Classic": [
      { value: "1", label: "Day 1 - 13th March 2025" },
      { value: "2", label: "Day 2 - 14th March 2025" },
    ],
    "Chub Cay Open": [
      { value: "1", label: "Day 1 - 28th March 2025" },
      { value: "2", label: "Day 2 - 29th March 2025" },
    ],
    "Chub Cay Invitational": [
      { value: "1", label: "Day 1 - 12th April 2025" },
      { value: "2", label: "Day 2 - 13th April 2025" },
    ],
  };


  return (
    <DashboardLayout>
      <ToastContainer />
      <div className="main-content">
        {/* Top Header */}
        <div className="header">
          <div className="header-row">
            <h1>Leaderboard</h1>
          </div>
        </div>
        {/* Body */}
        <div className="content-section">
          <div className="d-flex justify-content-end filter-row w-100 gap-1">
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
            <div className="col-md-auto ms-1">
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
                <option value="Chub Cay Classic">
                  Chub Cay Classic
                </option>
                <option value="Chub Cay Open">
                  Chub Cay Open
                </option>
                <option value="Chub Cay Invitational">
                  Chub Cay Invitational
                </option>
              </select>
            </div>
          </div>

          <div className="leader_board_table_container">
            {loading ? (
              <div className="loading-overlay">
                <Spinner animation="border" role="status" className="spinner">
                  <span className="visually-hidden">Loading...</span>
                </Spinner>
              </div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">No</th>
                    <th scope="col">Boat Name</th>
                    <th scope="col">Captain Name</th>

                    {/* Columns for "Blue Marline Cove Wahoo Open" */}
                    {tournament === "Blue Marline Cove Wahoo Open" && (
                      <>
                        <th scope="col">Fish Weight 1 (lbs)</th>
                        <th scope="col">Fish Weight 2 (lbs)</th>
                        <th scope="col">Fish Weight 3 (lbs)</th>
                        <th scope="col">Fish Weight 4 (lbs)</th>
                        <th scope="col">Fish Weight 5 (lbs)</th>
                      </>
                    )}

                    {/* Columns for "Chub Cay Classic" */}
                    {(tournament === "Chub Cay Classic" ||
                      tournament === "Chub Cay Open" ||
                      tournament === "Chub Cay Invitational") && (
                        <>
                          <th scope="col">Fish Type</th>
                          <th scope="col">Hook Up Time</th>
                          <th scope="col">Catch Up Time</th>
                        </>
                      )}


                    <th scope="col">Action</th>

                  </tr>
                </thead>

                <tbody>
                  {!loading && (
                    <>
                      {tournament === "Blue Marline Cove Wahoo Open" && (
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
                                <img
                                  onClick={() => editTournamentScoreHanlder(record)}
                                  src={EditIcon}
                                  alt="edit icon"
                                  className="ms-1"
                                  width={20}
                                  height={20}
                                />
                              ) : (
                                <img
                                  onClick={() => addTournamentScoreHanlder(record)}
                                  src={PlusIcon}
                                  alt="add icon"
                                  width={20}
                                  height={20}
                                />
                              )}
                            </td>
                          </tr>
                        ))
                      )}

                      {tournament === "Chub Cay Classic" && (
                        dayChubCay?.map((record, index) => {
                          const isDataMissing = !record.fish_type && !record.hook_up_time && !record.catch_up_time;

                          return (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>
                              <td>{record.boat_name}</td>
                              <td>{record.captain_name}</td>
                              <td>{record.fish_type || "----"}</td>
                              <td>{record.hook_up_time || "----"}</td>
                              <td>{record.catch_up_time || "----"}</td>
                              <td className="image-pointer">
                                {isDataMissing ? (
                                  <button className="btn btn-success" onClick={() => addChubCay(record)}>
                                    Add
                                  </button>
                                ) : (
                                  <img
                                    onClick={() => editChubCay(record)}
                                    src={EditIcon}
                                    alt="edit icon"
                                    className="ms-1"
                                    width={20}
                                    height={20}
                                  />
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}


                      {tournament === "Chub Cay Open" && (
                        dayChubCayOpen?.map((record, index) => {
                          const isDataMissing = !record.fish_type && !record.hook_up_time && !record.catch_up_time;

                          return (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>
                              <td>{record.boat_name}</td>
                              <td>{record.captain_name}</td>
                              <td>{record.fish_type || "----"}</td>
                              <td>{record.hook_up_time || "----"}</td>
                              <td>{record.catch_up_time || "----"}</td>
                              <td className="image-pointer">
                                {isDataMissing ? (
                                  <button className="btn btn-success" onClick={() => addChubCay(record)}>
                                    Add
                                  </button>
                                ) : (
                                  <img
                                    onClick={() => editChubCay(record)}
                                    src={EditIcon}
                                    alt="edit icon"
                                    className="ms-1"
                                    width={20}
                                    height={20}
                                  />
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}

                      {tournament === "Chub Cay Invitational" && (
                        dayChubCayInvitational?.map((record, index) => {
                          const isDataMissing = !record.fish_type && !record.hook_up_time && !record.catch_up_time;

                          return (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>
                              <td>{record.boat_name}</td>
                              <td>{record.captain_name}</td>
                              <td>{record.fish_type || "----"}</td>
                              <td>{record.hook_up_time || "----"}</td>
                              <td>{record.catch_up_time || "----"}</td>
                              <td className="image-pointer">
                                {isDataMissing ? (
                                  <button className="btn btn-success" onClick={() => addChubCay(record)}>
                                    Add
                                  </button>
                                ) : (
                                  <img
                                    onClick={() => editChubCay(record)}
                                    src={EditIcon}
                                    alt="edit icon"
                                    className="ms-1"
                                    width={20}
                                    height={20}
                                  />
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}

                    </>
                  )}

                </tbody>
              </table>

            )}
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

      <AddChubRecordModal
        show={isChubModalOpen}
        day={day}
        boatName={selectedRow?.boat_name}
        captainName={selectedRow?.captain_name}
        selectedRow={selectedRow}
        isEditMode={isEditMode}
        onSave={getTournamentRecord}
        onClose={() => {
          setIsEditMode(false);
          setIsChubModalOpen(false);
          setSelectedRow(null);
        }}
      />


      {/* <AddRecordModal
        show={isEditModalOpen}
        onClose={async () => {
          setIsEditModalOpen(false);
          await getTournamentRecord();
        }}
        onSubmit={async () => {
          await getTournamentRecord();
          setIsEditModalOpen(false);
        }}
        day={day}
        tournament={tournament}
        record={editingRecord}
      /> */}

      {/*<CustomDeleteModal
        show={showConfirmDeleteModal}
        onClose={() => setShowConfirmDeleteModal(false)}
        onConfirm={handleDeleteConfirmation}
      /> */}
    </DashboardLayout>
  );
};

export default LeaderBoard;
