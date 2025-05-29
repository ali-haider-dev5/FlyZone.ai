import { useState, useEffect } from "react";
import "../../assets/css/dashboard.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BiDetail } from "react-icons/bi";
import Select from "../../components/Select";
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
  const [showTournamentEvent, setShowTournamentEvent] = useState([]);
  const [registeredTeam, setRegisteredTeam] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [getTournamentEventAPI] = useGetAllTournamentEventForAdminMutation();
  const [GetAllRegisterTournament] = useGetAllRegisterTournamentMutation();
  const [selectedOption, setSelectedOption] = useState(null);
  const [optionsData, setOptionsData] = useState([]);

  const navigate = useNavigate();

  const optionsDataEvents = optionsData.map((x) => ({
    value: x.slug,
    label: x.name,
    id: x.id,
  }));
const fetchTournamentsEvents = async () => {
  try {
    const response = await getTournamentEventAPI();
    if (response?.data?.tournaments) {
      const blockedSlugs = [
        "blue-marlin-cove-championship",
        "blue-marlin-cove-wahoo-open",
        "west-end-meatfish-mania"
      ];

      const filteredEvents = response.data.tournaments.filter(
        (event) => !blockedSlugs.includes(event.slug)
      );

      setOptionsData(filteredEvents);

      if (filteredEvents.length > 0) {
        // Sort events by date descending (latest first)
        const sortedByLatest = [...filteredEvents].sort((a, b) =>
          new Date(b.startDate) - new Date(a.startDate)
        );

        const latestEvent = sortedByLatest[1];

        setSelectedOption({
          label: latestEvent.name,
          value: latestEvent.slug,
          id: latestEvent.id,
        });

        getTournamentRecord(latestEvent);
      }

      setShowTournamentEvent(filteredEvents);
    }
  } catch (err) {
    console.log(err);
  }
};


  const getTournamentRecord = async (selected) => {
    setLoading(true);

    if (
      selected?.label === "Chub Cay Classic 2025" ||
      selected?.label === "Chub Cay Open 2025" ||
      selected?.label === "Chub Cay Invitational 2025"
    ) {
      const filteredData = registerDummyData.filter(
        (item) => item.tournament_category === selected?.label
      );

      if (filteredData.length > 0) {
        setRegisteredTeam(filteredData);
      } else {
        setRegisteredTeam([]);
      }

      setLoading(false);
      return;
    }

    if (selected?.id) {
      try {
        const response = await GetAllRegisterTournament(selected?.id);
        if (
          response?.success === false &&
          response?.message === "Registration not found."
        ) {
          setRegisteredTeam([]);
        } else if (response?.data?.registeredTeams) {
          const enrichedTeams = response.data.registeredTeams.map((team) => {
            const scoringArray = team?.scoring?.scooring || [];

            const approvedCount = scoringArray.filter(
              (entry) => entry.isApproved === true
            ).length;
            const disapprovedCount = scoringArray.filter(
              (entry) => entry.isApproved === false
            ).length;

            return {
              ...team,
              approvedCount,
              disapprovedCount,
            };
          });

          setRegisteredTeam(enrichedTeams);
        } else {
          setRegisteredTeam([]);
        }
      } catch (err) {
        console.log("Error fetching data:", err);
        setRegisteredTeam([]);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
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

  const addTournamentScoreHanlder = async (row) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  };

  const editTournamentScoreHanlder = (row) => {
    setSelectedRow(row);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const handleDropdownChange = (selected) => {
    setSelectedOption(selected);
    setTournament(selected.value);
    getTournamentRecord(selected);
  };

  useEffect(() => {
    pageInitialization();
    fetchTournamentsEvents();
  }, []);
  const pageInitialization = async () => {
    await checkIsUserLoggedIn();
  };
  return (
    <>
      <ToastContainer />
      <div>
        <div className="header mt-4">
          <div className="header-row">
            <h1>Leaderboard</h1>
          </div>
        </div>
        <div className="content-section">
          <div className="d-flex justify-content-end filter-row w-100 gap-1">
            <Select
              options={optionsDataEvents}
              value={selectedOption}
              onChange={handleDropdownChange}
              placeholder="Select Tournament"
            />
          </div>

          <div className="leader_board_table_container">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">No</th>
                  <th scope="col">Boat Name</th>
                  <th scope="col">Captain Name</th>
             
                  
                  {["Burunu Boma"].includes(selectedOption?.label) && (
                    <>
                      <th scope="col">Approved</th>
                      <th scope="col">Disapproved</th>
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
                    {registeredTeam?.length === 0 ? (
                      <tr>
                        <td colSpan="9" className="text-center  p-4">
                          <strong>No Data Found</strong>
                        </td>
                      </tr>
                    ) : (
                      <>
                        {registeredTeam?.map((record, index) => {
                          return (
                            <tr key={index}>
                              <th scope="row">{index + 1}</th>

                              {[
                                "Chub Cay Classic 2025",
                                "Chub Cay Open 2025",
                                "Chub Cay Invitational 2025",
                              ].includes(selectedOption?.label) ? (
                                <>
                                  <td>{record?.boat_name || "N/A"}</td>{" "}
                                  <td>{record?.captain_name || "N/A"}</td>{" "}
                                  <td className="image-pointer">
                                    <BiDetail className="fs-3 text-muted" />{" "}
                                  </td>
                                </>
                              ) : (
                                <>
                                  <td>{record?.captain?.boatName || "N/A"}</td>
                                  <td>{record?.captain?.firstName || "N/A"}</td>
                                  <td>{record?.approvedCount || 0 }</td>
                                  <td>{record?.disapprovedCount ||  0 }</td>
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
                                 
                                </>
                              )}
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
        }}
      />
    </>
  );
};

export default LeaderBoard;
