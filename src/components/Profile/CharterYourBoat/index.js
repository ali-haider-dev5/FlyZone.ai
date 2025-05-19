import React, { useEffect, useState } from "react";
import { CharterYourBoatWrapper } from "./style";
import { AddEventWrapper } from "../../../pages/AdminPanel/Tournaments/AddEvent/style";
import {
  useGetEventByCatgoryQuery,
  useGetAllBoatQuery,
  useDeleteBoatMutation,
} from "../../../features/charterYourBoat/api";
import CaptainInformation from "./CaptainInformation";
import { IoMdArrowBack } from "react-icons/io";
import BoatForm from "./BoatForm";
import { useSelector } from "react-redux";
import { selectUser } from "../../../features/user/userSlice";
import { selectCharterBoats } from "../../../features/charterYourBoat/charterYourBoatSlice";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";
import { IoTrashOutline } from "react-icons/io5";
import { toast, ToastContainer } from "react-toastify";
import { useGetAllTournamentEventForAdminMutation } from "../../../features/tournaments/api";

function CharterYourBoat() {
  const [showBoatForm, setShowBoatForm] = useState(false);
  const [showCaptainInfo, setShowCaptainInfo] = useState(false);
  const [eventInfo, setEventInfo] = useState([]);
  const [selectedBoat, setSelectedBoat] = useState(null);
  const [getData, setGetData] = useState([]);
  const { user } = useSelector(selectUser);
  const charterBoats = useSelector(selectCharterBoats);

  // const {
  //   data: eventData,
  //   error: eventError,
  //   isLoading: eventLoading,
  // } = useGetEventByCatgoryQuery(user?.id);
    const [getAllTournamentEvents, { data: eventData, error: eventError }] = useGetAllTournamentEventForAdminMutation();
  
  const [deleteBoat] = useDeleteBoatMutation();
  const {
    data: allBoatData,
    error: boatError,
    isLoading: boatLoading,
    refetch,
  } = useGetAllBoatQuery(user?.id);

  const handleSeeDetails = (boat) => {
    setSelectedBoat(boat);
    setShowCaptainInfo(true);
  };
  const handleBack = () => {
    setShowCaptainInfo(false);
  };
  const handleAddBoatClick = () => {
    setShowBoatForm(true);
  };
  useEffect(() => {
  getAllTournamentEvents(); 
}, []); 
  useEffect(() => {
    const fetchData = async () => {
      if (eventData) {
        setEventInfo(eventData?.tournaments);
      }
      if (allBoatData) {
        setGetData(allBoatData);
      }

      await refetch();
    };

    fetchData();
  }, [eventData, eventError, charterBoats, allBoatData]);

  const handleDelete = async (id) => {
    try {
      const data = await deleteBoat(id);
      if (data) {
        toast.success("Boat Deleted Successfully!");
        await refetch();
      }
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  return (
    <CharterYourBoatWrapper>
      <ToastContainer />
      <div className="charter-your-boat-banner">
        <div className="charter-your-boat-headings d-flex flex-row align-items-center justify-content-between">
          <div>
            <div className="charter-your-boat-title">Charter Your Boat</div>
            <div className="charter-your-boat-content">
              Here you can charter your boats for a tournament
            </div>
          </div>
           <button
              className="btn btn-outline-primary load-more-btnn"
              onClick={handleAddBoatClick}
            >
              Add Your Boat
            </button>
          
        </div>

        <AddEventWrapper>
          {getData?.length === 0 ? (
            showBoatForm ? (
              <BoatForm showBoatForm={setShowBoatForm} eventInfo={eventInfo} />
            ) : (
              <div className="charter-your-boats-card d-flex flex-column justify-content-center">
                <div className="charter-your-boats-card-content">
                  <div className="charter-your-boat-empty m-auto d-flex flex-column align-items-center justify-content-center">
                    <div className="charter-your-boat-img w-100">
                      <img src={MyTeamImage} alt="No boats" className="w-100" />
                    </div>
                    <div className="charter-your-boat-card-text">
                      You have no boat to charter.
                    </div>
                    <div className="see-boats">
                      <button onClick={() => setShowBoatForm(true)}>
                        Charter Your Boat
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          ) : (
            <>
              {showBoatForm ? (
                <>
                  <BoatForm
                    showBoatForm={setShowBoatForm}
                    eventInfo={eventInfo}
                  />
                </>
              ) : (
                <>
                  {showCaptainInfo ? (
                    <>
                      {" "}
                      <div className="px-3 py-2">
                        <div onClick={handleBack}>
                          <IoMdArrowBack />
                        </div>

                        <CaptainInformation
                          boat={selectedBoat}
                          handleBack={handleBack}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="d-flex flex-column">
                        {/* Occupied Boats */}
                        <div className="charter-your-boat-card d-flex flex-column justify-content-center">
                          <div className="charter-your-boat-heading">
                            Occupied Boats
                          </div>

                          <div className="charter-your-boat-container row mb-2 ">
                            {getData?.listings
                              ?.filter((boat) => boat.occupied)
                              .map((boat, idx) => (
                                <div
                                  key={boat.id || idx}
                                  className={`col-12 col-md-6 col-lg-4 d-flex justify-content-center ${
                                    idx >= 3 ? "mt-4" : ""
                                  }`}
                                >
                                  <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative tournament-box">
                                    <div className="charter-your-boat-img-card">
                                      <img src={boat.images[0]} alt="Boat" />
                                    </div>
                                    <div
                                      className="delete-icon position-absolute"
                                      onClick={() => {
                                        handleDelete(boat.id)
                                      }}
                                    >
                                      <IoTrashOutline />
                                    </div>
                                    <div className="charter-your-boat-name d-flex flex-column w-100">
                                      <div className="charter-your-boat-row d-flex justify-content-between">
                                        <div>Boat Name</div>
                                        <div>{boat.boatName}</div>
                                      </div>
                                      <div className="charter-your-boat-row d-flex justify-content-between">
                                        <div>From</div>
                                        <div className="charter-your-boat-date">
                                          {new Date(
                                            boat.events?.[0]?.startDate
                                          ).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                          })}
                                        </div>
                                      </div>
                                      <div className="charter-your-boat-row d-flex justify-content-between">
                                        <div>To</div>
                                        <div className="charter-your-boat-date">
                                          {new Date(
                                            boat.events?.[0]?.endDate
                                          ).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                          })}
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
                              ))}
                          </div>
                        </div>

                        {/* Free to Occupy Boats */}
                        <div className="charter-your-boat-card d-flex flex-column justify-content-center">
                          <div className="charter-your-boat-heading">
                            Free to Occupy
                          </div>
                          <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-4 align-content-center flex-nowrap justify-content-center flex-lg-wrap flex-md-wrap">
                            {getData?.listings
                              ?.filter((boat) => boat.occupied === false)
                              .map((boat, idx) => (
                                <div
                                  key={boat.id || idx}
                                >
                                  <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative">
                                    <div
                                      className="delete-icon position-absolute cursor-pointer"
                                      onClick={() => handleDelete(boat.id)}
                                    >
                                      <IoTrashOutline />
                                    </div>

                                    <div className="charter-your-boat-img-card">
                                      <img src={boat.images[0]} alt="Boat" />
                                    </div>
                                    <div className="charter-your-boat-name d-flex flex-column w-100">
                                      <div className="charter-your-boat-row d-flex justify-content-between">
                                        <div>{boat.boatName}</div>
                                        <div className="charter-your-boat-date">
                                          Available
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
                              ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </AddEventWrapper>
      </div>
    </CharterYourBoatWrapper>
  );
}

export default CharterYourBoat;
