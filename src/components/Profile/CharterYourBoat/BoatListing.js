// BoatListing.js
import React, { useEffect, useState } from "react";
import { CharterYourBoatWrapper } from "./style";
import { toast, ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { IoMdArrowBack } from "react-icons/io";
import { selectUser } from "../../../features/user/userSlice";
import { AddEventWrapper } from "../../../pages/AdminPanel/Tournaments/AddEvent/style";
import {
  useGetAllBoatQuery,
  useDeleteBoatMutation,
} from "../../../features/charterYourBoat/api";
import { useGetAllTournamentEventForAdminMutation } from "../../../features/tournaments/api";
import CaptainInformation from "./CaptainInformation";
import { Loader } from "../../Loader";
import BoatForm from "./BoatForm";
import { selectCharterBoats } from "../../../features/charterYourBoat/charterYourBoatSlice";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";
import AllBoats from "./BoatCard/AllBoats";

function BoatListing({
  type,
  showCaptainInfo,
  setShowCaptainInfo,
  showBoatForm,
  setShowBoatForm,
}) {
  const [eventInfo, setEventInfo] = useState([]);
  const [selectedBoat, setSelectedBoat] = useState(null);
  const [getData, setGetData] = useState(null);
  const { user } = useSelector(selectUser);
  const charterBoats = useSelector(selectCharterBoats);
  const [getAllTournamentEvents, { data: eventData }] =
    useGetAllTournamentEventForAdminMutation();
  const [deleteBoat] = useDeleteBoatMutation();

  const {
    data: allBoatData,
    error: getAllBoatError,
    isLoading: boatLoading,
    isFetching,
    refetch,
  } = useGetAllBoatQuery(user?.id, { skip: !user?.id });

  const handleSeeDetails = (boatFromList) => {
    setSelectedBoat(boatFromList);
    setShowCaptainInfo(true);
  };

  const handleBack = () => {
    setShowCaptainInfo(false);
    setSelectedBoat(null);
  };

  useEffect(() => {
    getAllTournamentEvents();
  }, [getAllTournamentEvents]);
  useEffect(() => {
    if (eventData?.tournaments) {
      setEventInfo(eventData.tournaments); // Assuming setEventInfo is a state setter
    }

    if (allBoatData && allBoatData.listings) {
      let filteredBoats;

      if (type === "all") {
        filteredBoats = allBoatData.listings;
      } else if (type === "approved") {
        filteredBoats = allBoatData.listings.filter((boat) => {
          const boatItselfIsApproved = boat.status === "approved";
          const hasApprovedAvailabilityRequest =
            Array.isArray(boat.availabilityRequest) &&
            boat.availabilityRequest.some(
              (request) => request.status === "approved"
            );

          return boatItselfIsApproved && hasApprovedAvailabilityRequest;
        });
      } else {
        filteredBoats = allBoatData.listings.filter(
          (boat) => boat.status === type
        );
      }
      setGetData(filteredBoats);
    } else {
      setGetData([]);
    }
  }, [eventData, allBoatData, type, setEventInfo, setGetData]);

  const handleDelete = async (id) => {
    try {
      const data = await deleteBoat(id).unwrap();
      if (data) {
        toast.success("Boat Deleted Successfully!");
      }
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete boat.");
      console.error("Failed to delete:", err);
    }
  };

  if (boatLoading && getData === null) {
    return <Loader />;
  }

  return (
    <CharterYourBoatWrapper>
      <div className="charter-your-boat-banner border-0">
        <AddEventWrapper>
          {!showCaptainInfo && !showBoatForm && getData?.length === 0 && (
            <div className="charter-your-boats-card d-flex flex-column justify-content-center">
              <div className="charter-your-boats-card-content">
                <div className="charter-your-boat-empty m-auto d-flex flex-column align-items-center">
                  <div
                    className="charter-your-boat-img w-100"
                    style={{ maxWidth: "200px", margin: "0 auto 20px auto" }}
                  >
                    <img
                      src={MyTeamImage}
                      alt="No boats"
                      className="w-100 h-auto"
                    />
                  </div>
                  <div className="charter-your-boat-card-text">
                    You have no boats listed.
                  </div>
                  <div className="see-boats mt-3">
                    <button
                      onClick={() => setShowBoatForm(true)}
                      className="btn "
                    >
                      Add Your Boat
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showBoatForm ? (
            <BoatForm
              showBoatForm={setShowBoatForm}
              eventInfo={eventInfo}
              refetchBoatList={refetch}
            />
          ) : showCaptainInfo ? (
            <>
              <div className="px-3 py-2">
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
                  refetchBoats={refetch}
                  isAdmin={false}
                />
              </div>
            </>
          ) : (
            <>
              {(boatLoading || isFetching) && <Loader />}
              {!boatLoading && !isFetching && getData && (
                <AllBoats
                  boats={getData}
                  handleDelete={handleDelete}
                  handleSeeDetails={handleSeeDetails}
                  checkType={type}
                   refetchBoats={refetch}
                />
              )}
            </>
          )}
        </AddEventWrapper>
      </div>
      <ToastContainer />
    </CharterYourBoatWrapper>
  );
}

export default BoatListing;
