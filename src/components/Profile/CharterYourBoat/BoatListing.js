import { useEffect, useState } from "react";
import { CharterYourBoatWrapper } from "./style";
import { toast, ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import { IoMdArrowBack } from "react-icons/io";
import { selectUser } from "../../../features/user/userSlice";
import { AddEventWrapper } from "../../../pages/AdminPanel/Tournaments/AddEvent/style";
import {
  useGetAllBoatMutation,
  useDeleteBoatMutation,
} from "../../../features/charterYourBoat/api";
import {
  useGetAvailabilityRequestByuserIdMutation,
  useDeleteAvailabilityRequestMutation,
} from "../../../features/AvailableRequest/api";
import { useGetAllTournamentEventForAdminMutation } from "../../../features/tournaments/api";
import CaptainInformation from "./CaptainInformation";
import { Loader } from "../../Loader";
import BoatForm from "./BoatForm";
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
  const [selectedBoatOrAvailability, setSelectedBoatOrAvailability] =
    useState(null);
  const [detailsListType, setDetailsListType] = useState("new");
  const [getData, setGetData] = useState(null);
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  const [getTournamentEventAPI] = useGetAllTournamentEventForAdminMutation();
  const [loading, setLoading] = useState(false);
  const [deleteBoat] = useDeleteBoatMutation();
  const [boatList, setBoatList] = useState([]);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  // 1) Fetch tournament events once on mount
  useEffect(() => {
    const fetchEventData = async () => {
      try {
        if (user?.id) {
          const response = await getTournamentEventAPI(user.id).unwrap();
          if (response?.tournaments) {
            setEventInfo(response.tournaments);
          }
        }
      } catch (error) {
        console.error("Failed to fetch tournament events", error);
      }
    };
    fetchEventData();
  }, [user?.id, getTournamentEventAPI]);

  // 2) useGetAllBoatMutation provides a function to fetch boats
  const [allBoatData] = useGetAllBoatMutation();

  // 3) Correctly use the availability-by-user-id mutation as a trigger + result
  const [
    getAvailabilityByUserId,
    { data: userAvailabilityData, isLoading: availabilityLoading },
  ] = useGetAvailabilityRequestByuserIdMutation();

  // 4) Trigger availability fetch when `type === "approved"` and user exists
  useEffect(() => {
    if (type === "approved" && user?.id) {
      getAvailabilityByUserId(user.id);
    }
  }, [user?.id, type, getAvailabilityByUserId]);

  const handleSeeDetails = (item, listContextType) => {
    setSelectedBoatOrAvailability(item);
    setDetailsListType(listContextType);
    setShowCaptainInfo(true);
  };
  const handleBack = () => {
    setShowCaptainInfo(false);
    setSelectedBoatOrAvailability(null);
  };

  // 5) Fetch and filter boats whenever user, type, or refetchTrigger changes
  useEffect(() => {
    const getData = async () => {
      if (!user?.id) return;
      try {
        setLoading(true);
        const response = await allBoatData(user.id).unwrap();
        const boats = response?.listings || [];

        let filteredBoats = boats;
        if (type === "approved") {
          filteredBoats = boats.filter((boat) => {
            const approved = boat.status === "approved";
            const hasApprovedAvailability =
              Array.isArray(boat.availabilityRequest) &&
              boat.availabilityRequest.some((req) => req.status === "approved");
            return approved && hasApprovedAvailability;
          });
        } else if (type === "occupied") {
          filteredBoats = boats.filter((boat) => boat.occupied === true);
        } else if (type !== "all") {
          filteredBoats = boats.filter((boat) => boat.status === type);
        }

        setBoatList(filteredBoats);
        setGetData(filteredBoats);
      } catch (error) {
        console.error("Error fetching boats:", error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [user?.id, type, refetchTrigger, allBoatData]);

  // 6) Handle boat deletion
  const handleDelete = async (id) => {
    try {
      await deleteBoat(id).unwrap();
      toast.success("Boat Deleted Successfully!");
      setRefetchTrigger((prev) => prev + 1);
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete boat.");
    }
  };
  const isLoading = loading;

  // 7) Determine when to show “no data” message
  const showNoDataMessage = () => {
    if (showCaptainInfo || showBoatForm) return false;
    if (
      isLoading ||
      (type === "approved" && availabilityLoading && !userAvailabilityData)
    ) {
      return false;
    }

    if (type === "approved") {
      const mainListIsEmpty = !getData || getData.length === 0;
      const availabilityListIsEmpty =
        !userAvailabilityData?.boatAvailabilityRequest ||
        userAvailabilityData.boatAvailabilityRequest.length === 0;
      return mainListIsEmpty && availabilityListIsEmpty;
    }
    return !getData || getData.length === 0;
  };

  let boatForCaptainInfo = selectedBoatOrAvailability;
  let availabilityRequestForCaptainInfo = null;

  if (selectedBoatOrAvailability && detailsListType === "tournament") {
    boatForCaptainInfo = selectedBoatOrAvailability;
    availabilityRequestForCaptainInfo = selectedBoatOrAvailability;
  }

  return (
    <CharterYourBoatWrapper>
      <div className="charter-your-boat-banner border-0">
        <AddEventWrapper>
          {isLoading && <Loader />}

          {!isLoading && showNoDataMessage() && (
            <div className="charter-your-boats-card d-flex flex-column justify-content-center pb-5">
              <div className="charter-your-boats-card-content">
                <div className="charter-your-boat-empty m-auto d-flex flex-column align-items-center">
                  <div className="charter-your-boat-img">
                    <img
                      src={MyTeamImage}
                      alt="No boats"
                      className="w-100"
                    />
                  </div>
                  <div className="charter-your-boat-card-text">
                    You have no boats listed for this category.
                  </div>
                  <div className="see-boats mt-3">
                    <button
                      onClick={() => setShowBoatForm(true)}
                      className="btn"
                    >
                      Add Your Boat
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!isLoading && !showNoDataMessage() && showBoatForm ? (
            <BoatForm
              showBoatForm={setShowBoatForm}
              eventInfo={eventInfo}
              refetchBoatList={() => setRefetchTrigger((prev) => prev + 1)}
            />
          ) : !isLoading &&
            !showNoDataMessage() &&
            showCaptainInfo &&
            boatForCaptainInfo ? (
            <div className="px-3 py-2 mt-2">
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
                boat={boatForCaptainInfo}
                availabilityRequest={availabilityRequestForCaptainInfo}
                listType={detailsListType}
                handleBack={handleBack}
                isAdmin={false}
                refetchBoats={() => setRefetchTrigger((prev) => prev + 1)}
              />
            </div>
          ) : (
            !isLoading &&
            !showNoDataMessage() && (
              <AllBoats
                boats={boatList}
                handleDelete={handleDelete}
                handleSeeDetails={handleSeeDetails}
                checkType={type}
              />
            )
          )}
        </AddEventWrapper>
      </div>
      <ToastContainer />
    </CharterYourBoatWrapper>
  );
}

export default BoatListing;
