import { useEffect, useState } from "react";
import { CharterYourBoatWrapper } from "../../../components/Profile/CharterYourBoat/style";
import { AddEventWrapper } from "../Tournaments/AddEvent/style";
import { useAllBoatQuery } from "../../../features/charterYourBoat/api";
import { useGetAvailabilityRequestsQuery } from "../../../features/AvailableRequest/api";
import { IoMdArrowBack } from "react-icons/io";
import { ToastContainer } from "react-toastify";
import Select from "../../../components/Select";
import CaptainInformation from "../../../components/Profile/CharterYourBoat/CaptainInformation";
import BoatList from "./BoatList";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";
import { TeamDetailsTabsWrapper } from "../../../components/Profile/MyTeam/TeamDetails/style";

function CharterYourBoat() {
  const [showCaptainInfo, setShowCaptainInfo] = useState(false);
  const [selectedBoat, setSelectedBoat] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [listType, setListType] = useState("new");
  const { data: allBoatData, refetch: refetchAllBoats } = useAllBoatQuery();
  const { data: tournamentBoatData, refetch: refetchTournamentBoats } =
    useGetAvailabilityRequestsQuery(undefined, {
      skip: listType !== "tournament",
    });

  const rawListings =
    listType === "tournament"
      ? tournamentBoatData?.boatAvailabilityRequest
      : allBoatData?.listings;

  useEffect(() => {
    if (listType === "tournament") {
      refetchTournamentBoats();
    } else {
      refetchAllBoats();
    }
  }, [listType, refetchTournamentBoats, refetchAllBoats]);

  const statusOptions = [
    { id: 0, name: "All" },
    { id: 1, name: "pending" },
    { id: 2, name: "approved" },
    { id: 3, name: "rejected" },
  ];

  const handleStatusChange = (selectedOption) => {
    const value = selectedOption?.label?.toLowerCase();
    if (value === "all") {
      setSelectedStatus(null);
    } else {
      setSelectedStatus(value);
    }
  };

  const handleSeeDetails = (boatEntry) => {
    setSelectedBoat(boatEntry);
    setShowCaptainInfo(true);
  };

  const handleBack = () => {
    setShowCaptainInfo(false);
    setSelectedBoat(null);
  };

  const userOptions = statusOptions.map((status) => ({
    value: status.id,
    label: status.name,
  }));

  const listings = rawListings || [];
  const filteredData =
    selectedStatus === null
      ? listings
      : listings.filter(
          (item) => item.status?.toLowerCase() === selectedStatus
        );

  const handleTabChange = (tab) => {
    setListType(tab);
    setSelectedStatus(null);
    setShowCaptainInfo(false);
  };

  return (
    <>
      <ToastContainer />
      <div className="d-flex justify-content-between mb-2">
        <h3>Charter Your Boat</h3>
      </div>
      <span className="caption">
        Here you can charter your boats for a tournament.
      </span>
      <div className="charter-your-boat-banner bg-white rounded mt-4">
        <CharterYourBoatWrapper>
          <TeamDetailsTabsWrapper>
            <div className="team-details-tabs-main">
              <ul
                className="nav nav-pills mb-3 d-flex flex-row chat-header-tabs team-details-header m-4"
                id="pills-tab"
                role="tablist"
              >
                <li className="nav-item" style={{ flex: 1 }}>
                  <button
                    className={`nav-link ${listType === "new" ? "active" : ""}`}
                    onClick={() => handleTabChange("new")}
                    role="tab"
                    aria-selected={listType === "new"}
                  >
                    New Boat Requests
                  </button>
                </li>
                <li className="nav-item" style={{ flex: 1 }}>
                  <button
                    className={`nav-link ${
                      listType === "tournament" ? "active" : ""
                    }`}
                    onClick={() => handleTabChange("tournament")}
                    role="tab"
                    aria-selected={listType === "tournament"}
                  >
                    Availability Boat Requests
                  </button>
                </li>
              </ul>
            </div>
          </TeamDetailsTabsWrapper>

          <AddEventWrapper>
            {showCaptainInfo ? (
              // ========= CAPTAIN INFO VIEW =========
              <div className="px-3 py-2">
                {/* <div
                  onClick={handleBack}
                  style={{ cursor: "pointer", width: "fit-content" }}
                  className="mb-2"
                >
                  <IoMdArrowBack size={24} />
                </div> */}
                <div
                  onClick={handleBack}
                  style={{
                    cursor: "pointer",
                    marginBottom: "1rem",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  <IoMdArrowBack size={24} />{" "}
                  <span style={{ marginLeft: "8px" }}>Back to list</span>
                </div>
                <CaptainInformation
                  boat={selectedBoat}
                  handleBack={handleBack}
                  refetchBoats={
                    listType === "tournament"
                      ? refetchTournamentBoats
                      : refetchAllBoats
                  }
                  listType={listType}
                  isAdmin={true}
                />
              </div>
            ) : (
              // ========= LIST VIEW (WITH SELECT ALWAYS VISIBLE) =========
              <>
                <div className="d-flex justify-content-end p-4">
                  <Select
                    options={userOptions}
                    value={userOptions.find(
                      (option) =>
                        option.label.toLowerCase() ===
                        (selectedStatus || "all").toLowerCase()
                    )}
                    onChange={handleStatusChange}
                    placeholder="Choose Status..."
                  />
                </div>

                {!filteredData || filteredData.length === 0 ? (
                  <div className="charter-your-boats-card d-flex flex-column justify-content-center">
                    <div className="charter-your-boats-card-content">
                      <div className="charter-your-boat-empty m-auto d-flex flex-column align-items-center justify-content-center">
                        <div
                          className="charter-your-boat-img w-100"
                          style={{
                            maxWidth: "200px",
                            margin: "0 auto 20px auto",
                          }}
                        >
                          <img
                            src={MyTeamImage}
                            alt="No boats found"
                            className="w-100 h-auto"
                          />{" "}
                        </div>
                        <div className="charter-your-boat-card-text text-center">
                          {selectedStatus && listings.length > 0
                            ? `No boats match the status "${selectedStatus}".`
                            : listType === "new"
                            ? "You have no new boats to charter."
                            : "You have no tournament boats to charter."}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <BoatList
                    boats={filteredData}
                    onSeeDetails={handleSeeDetails}
                    listType={listType}
                  />
                )}
              </>
            )}
          </AddEventWrapper>
        </CharterYourBoatWrapper>
      </div>
    </>
  );
}

export default CharterYourBoat;
