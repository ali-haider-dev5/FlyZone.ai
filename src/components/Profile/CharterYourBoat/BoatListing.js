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
import OccupiedBoats from "./BoatCard/OccupiedBoats ";
import FreeToOccupyBoats from "./BoatCard/FreeToOccupyBoats";
import PendingRequest from "./BoatCard/PendingRequest";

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
  const [getAllTournamentEvents, { data: eventData }] = useGetAllTournamentEventForAdminMutation();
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
      setEventInfo(eventData.tournaments);
    }

    if (getAllBoatError) {
      const status = getAllBoatError.status;
      const errorData = getAllBoatError.data;

      if (status === 404 || (errorData && errorData.code === 404 && errorData.message === "No boat listings found for that captain")) {
        setGetData({ listings: [] });
      } else {
        console.error("Failed to fetch boat listings:", getAllBoatError);
        setGetData({ listings: [] }); // Also set to empty on other errors to avoid showing stale data
      }
    } else if (allBoatData) {
      setGetData(allBoatData);
    } else if (!boatLoading && !isFetching && !allBoatData && !getAllBoatError) {
      setGetData({ listings: [] });
    }
  }, [eventData, allBoatData, getAllBoatError, boatLoading, isFetching, charterBoats]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this boat?")) return;
    try {
      await deleteBoat(id).unwrap();
      toast.success("Boat Deleted Successfully!");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete boat.");
      console.error("Failed to delete:", err);
    }
  };

  let listTypeForCaptainInfo;
  if (type === "pending") {
    listTypeForCaptainInfo = "tournament";
  } else {
    listTypeForCaptainInfo = "new";
  }

  const occupiedBoatsList = getData?.listings ? getData.listings.filter(b => b.occupied) : [];
  const freeBoatsList = getData?.listings ? getData.listings.filter(b => !b.occupied) : [];

  if (boatLoading && getData === null) {
    return <Loader />;
  }

  return (
    <CharterYourBoatWrapper>
      <ToastContainer />
      <div className="charter-your-boat-banner border-0">
        <AddEventWrapper>
          {/* General Empty State: Shows if no boats at all for "free" type */}
          {!showCaptainInfo &&
            !showBoatForm &&
            type === "free" && 
            (!getData?.listings || getData.listings.length === 0) && (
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
                  listType={listTypeForCaptainInfo}
                />
              </div>
            </>
          ) : (
            <>
              {(boatLoading || isFetching) && <Loader />}
              
              {!boatLoading && !isFetching && type === "occupied" && (
                <OccupiedBoats
                  boats={occupiedBoatsList}
                  handleDelete={handleDelete}
                  handleSeeDetails={handleSeeDetails}
                />
              )}

              {!boatLoading && !isFetching && type === "free" && 
                // Only render FreeToOccupyBoats if there are listings.
                // If getData.listings is empty, the general empty state above (for "free" type) handles it.
                getData?.listings && getData.listings.length > 0 && (
                <FreeToOccupyBoats
                  boats={freeBoatsList}
                  handleDelete={handleDelete}
                  handleSeeDetails={handleSeeDetails}
                />
              )}
            
              {type === "pending" && (
                <PendingRequest handleSeeDetails={handleSeeDetails} />
              )}
            </>
          )}
        </AddEventWrapper>
      </div>
    </CharterYourBoatWrapper>
  );
}

export default BoatListing;