import { useState, useEffect } from "react";
import "../../assets/css/dashboard.css";
import { BiDetail } from "react-icons/bi";
import Select from "../../components/Select";
import { useNavigate } from "react-router-dom";
import { useGetAllTournamentEventForAdminMutation } from "../../features/tournaments/api";
import { useGetAlldynamicRegisterTournamentMutation } from "../../features/Registration/api";
import { registerDummyData } from "../../utils/registerDummyData";
import { BrunuBomaregisteredTeams } from "../../utils/BrunuBomaDummyData";

const LeaderBoard = () => {
  const [loading, setLoading] = useState(false);
  const [tournament, setTournament] = useState("");
  const [registeredTeam, setRegisteredTeam] = useState  ([]);

  const [selectedOption, setSelectedOption] = useState(null);
  const [optionsData, setOptionsData] = useState([]);

  const [getTournamentEventAPI] = useGetAllTournamentEventForAdminMutation();
  const [getAllRegisterTournament] =
    useGetAlldynamicRegisterTournamentMutation();

  const navigate = useNavigate();
  const blockedSlugs = [
    "blue-marlin-cove-championship",
    "blue-marlin-cove-wahoo-open",
    "west-end-meatfish-mania",
  ];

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
          "west-end-meatfish-mania",
        ];

        const filteredEvents = response.data.tournaments.filter(
          (event) => !blockedSlugs.includes(event.slug)
        );

        setOptionsData(filteredEvents);

        if (filteredEvents.length > 0) {
          const sortedByLatest = [...filteredEvents].sort(
            (a, b) => new Date(b.startDate) - new Date(a.startDate)
          );

          const latestEvent = sortedByLatest[0];

          if (latestEvent) {
            const defaultOption = {
              label: latestEvent.name,
              value: latestEvent.slug,
              id: latestEvent.id,
            };

            setSelectedOption(defaultOption);
            await getTournamentRecord(defaultOption);
          }
        }
      }
    } catch (err) {
      console.error("Error fetching tournaments:", err);
    }
  };

  const getTournamentRecord = async (selected) => {
    if (!selected) return;

    setLoading(true);
    try {
      const { label, id } = selected;

      if (
        [
          "Chub Cay Classic 2025",
          "Chub Cay Open 2025",
          "Chub Cay Invitational 2025",
        ].includes(label)
      ) {
        const filteredData = registerDummyData.filter(
          (item) => item.tournament_category === label
        );
        setRegisteredTeam(filteredData);
        return;
      }

      if (label === "Burunu Boma") {
        setRegisteredTeam(BrunuBomaregisteredTeams);
        return;
      }

      if (id) {
        const response = await getAllRegisterTournament(id).unwrap();
        setRegisteredTeam(response?.registrations || []);
        return;
      }

      setRegisteredTeam([]);
    } catch (err) {
      console.error("Error fetching records:", err);
      setRegisteredTeam([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDropdownChange = async (selected) => {
    setSelectedOption(selected);
    setTournament(selected.value);
    await getTournamentRecord(selected);
  };

  useEffect(() => {
    fetchTournamentsEvents();
  }, []);

  return (
    <>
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
                  <th>No</th>
                  <th>Boat Name</th>
                  <th>Captain Name</th>
                  {selectedOption?.label === "Burunu Boma" && (
                    <>
                      <th>Approved</th>
                      <th>Disapproved</th>
                    </>
                  )}
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="9" className="text-center p-4">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : registeredTeam?.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center p-4">
                      <strong>No Data Found</strong>
                    </td>
                  </tr>
                ) : (
                  registeredTeam?.map((record, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      {selectedOption?.label === "Burunu Boma" ? (
                        <>
                          <td>{record?.captain?.boatName || "N/A"}</td>
                          <td>{record?.captain?.firstName || "N/A"}</td>
                          <td>{record?.approvedCount || 0}</td>
                          <td>{record?.disapprovedCount || 0}</td>
                          <td>
                            <BiDetail className="fs-3 text-muted" />
                          </td>
                        </>
                      ) : (
                        <>
                          {(record?.boatId && (
                            <td>{record?.boatId?.boatName || "N/A"}</td>
                          )) || (
                            <td>
                              {" "}
                              {record?.boat_name ||
                                record?.userId?.boatName ||
                                "N/A"}
                            </td>
                          )}

                          <td>
                            {record?.captain_name ||
                              record?.userId?.firstName ||
                              "N/A"}
                          </td>
                          <td
                            style={{
                              cursor: !blockedSlugs.includes(
                                selectedOption?.value
                              )
                                ? "pointer"
                                : "not-allowed",
                            }}
                            onClick={() => {
                              if (
                                !blockedSlugs.includes(selectedOption?.value)
                              ) {
                                navigate("/admin-dashboard/detail", {
                                  state: {
                                    eventId: record?.eventId?._id,
                                  },
                                });
                              }
                            }}
                          >
                            <BiDetail className="fs-3" />
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default LeaderBoard;
