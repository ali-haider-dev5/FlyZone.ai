import React, { useEffect, useState } from "react";
import { CharterYourBoatWrapper } from "../../../components/Profile/CharterYourBoat/style";
import { AddEventWrapper } from "../Tournaments/AddEvent/style";
import {
  useGetEventByCatgoryQuery,
  useAllBoatQuery,
} from "../../../features/charterYourBoat/api";
import { IoMdArrowBack } from "react-icons/io";
import BoatForm from "../../../components/Profile/CharterYourBoat/BoatForm";
import CaptainInformation from "../../../components/Profile/CharterYourBoat/CaptainInformation";
import Select from "../../../components/Select";

import { useSelector } from "react-redux";
import { selectUser } from "../../../features/user/userSlice";
import { selectCharterBoats } from "../../../features/charterYourBoat/charterYourBoatSlice";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";
import { ToastContainer } from "react-toastify";

function CharterYourBoat() {
  // UI state
  const [showBoatForm, setShowBoatForm] = useState(false);
  const [showCaptainInfo, setShowCaptainInfo] = useState(false);
  const [eventInfo, setEventInfo] = useState([]);
  const [selectedBoat, setSelectedBoat] = useState(null);
  const [getData, setGetData] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);

  // Redux selectors
  const { user } = useSelector(selectUser);
  const charterBoats = useSelector(selectCharterBoats);

  // Status options
  const statusOptions = [
    { id: 0, name: "ALL" },
    { id: 1, name: "Pending" },
    { id: 2, name: "Accepted" },
    { id: 3, name: "Rejected" },
  ];

  // RTK Query hooks
  const { data: eventData, error: eventError } = useGetEventByCatgoryQuery(
    user?.id
  );

  const { data: allBoatData, error: boatError, refetch } = useAllBoatQuery();

  // Effect to sync data from queries to local state
  useEffect(() => {
    if (eventData) setEventInfo(eventData?.events || []);
    if (allBoatData) setGetData(allBoatData);

    // Refetch if needed (you can optimize to avoid unnecessary calls)
    // await refetch(); // Not awaited here, better call once if really needed
  }, [eventData, allBoatData, charterBoats]);

  // Filter boats by status
  const filteredBoats = selectedStatus
    ? getData?.listings?.filter((boat) => boat.status === selectedStatus)
    : getData?.listings;

  // Map status to CSS class names for styling
  const getStatusClass = (status) => {
    switch (status) {
      case "Rejected":
        return "status-rejected";
      case "Pending":
        return "status-pending";
      case "Accepted":
        return "status-accepted";
      default:
        return "";
    }
  };

  // Prepare options for Select component
  const userOptions = statusOptions.map((status) => ({
    value: status.id,
    label: status.name,
  }));

  // Handle status filter change
  const handleStatusChange = (selectedOption) => {
    setSelectedStatus(
      selectedOption?.label === "ALL" ? null : selectedOption?.label
    );
  };

  // Show boat details (captain info)
  const handleSeeDetails = (boat) => {
    setSelectedBoat(boat);
    setShowCaptainInfo(true);
  };

  // Go back from captain info view
  const handleBack = () => {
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
          <AddEventWrapper>
            {!getData || !getData.listings ? (
              showBoatForm ? (
                <BoatForm
                  showBoatForm={setShowBoatForm}
                  eventInfo={eventInfo}
                />
              ) : (
                <div className="charter-your-boats-card d-flex flex-column justify-content-center ">
                  <div className="charter-your-boats-card-content">
                    <div className="charter-your-boat-empty m-auto d-flex flex-column align-items-center justify-content-center">
                      <div className="charter-your-boat-img w-100">
                        <img
                          src={MyTeamImage}
                          alt="No boats"
                          className="w-100"
                        />
                      </div>
                      <div className="charter-your-boat-card-text">
                        You have no boat to charter.
                      </div>
                      <div className="see-boats">
                        <button >
                          Charter Your Boat
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            ) : (
              // Your existing boat list rendering goes here
              <>
                {showBoatForm ? (
                  <BoatForm
                    showBoatForm={setShowBoatForm}
                    eventInfo={eventInfo}
                  />
                ) : showCaptainInfo ? (
                  <div className="px-3 py-2">
                    <div onClick={handleBack} style={{ cursor: "pointer" }}>
                      <IoMdArrowBack size={24} />
                    </div>
                    <CaptainInformation
                      boat={selectedBoat}
                      handleBack={handleBack}
                      refetchBoats={refetch}
                    />
                  </div>
                ) : (
                  <>
                    <div className="d-flex justify-content-end p-4">
                      <Select
                        options={userOptions}
                        value={userOptions.find((option) => option.label === (selectedStatus || "ALL"))}
                        onChange={handleStatusChange}
                        placeholder="Choose Status..."
                      />
                    </div>
                    <div className="d-flex flex-column">
                      <div className="charter-your-boat-card d-flex flex-column justify-content-center">
                        <div className="charter-your-boat-container mb-2 bg-transparent d-flex flex-column flex-lg-row gap-4 flex-wrap justify-content-center align-content-center">
                          {filteredBoats && filteredBoats.length > 0 ? (
                            filteredBoats.map((boat) => (
                              <div key={boat.id}>
                                <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative">
                                  <div className="charter-your-boat-img-card">
                                    <img src={boat.images[0]} alt="Boat" />
                                  </div>
                                  <div className="charter-your-boat-name d-flex flex-column w-100">
                                    <div className="charter-your-boat-row d-flex justify-content-between">
                                      <div>{boat.boatName}</div>
                                      <div
                                        className={`charter-your-boat-date ${getStatusClass(
                                          boat.status
                                        )}`}
                                      >
                                        {boat.status}
                                      </div>
                                    </div>
                                    <div
                                      className="charter-your-boat-details"
                                      style={{
                                        cursor: "pointer",
                                        color: "#0584fa",
                                      }}
                                      onClick={() => handleSeeDetails(boat)}
                                    >
                                      See Details Here
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="no-boat-found-text text-center p-4">
                              No boat found.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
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
