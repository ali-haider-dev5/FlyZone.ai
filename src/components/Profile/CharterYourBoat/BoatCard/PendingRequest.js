import { IoTrashOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import {
  useAllAvailableBoatQuery,
  useDeleteAvailableBoatMutation,
} from "../../../../features/charterYourBoat/api";
import { Loader } from "../../../Loader";
import { toast, ToastContainer } from "react-toastify";

const PendingRequest = ({ handleSeeDetails }) => {
  const [pendingData, setPendingData] = useState([]);
  const [deleteBoat] = useDeleteAvailableBoatMutation();

  const {
    data: allAvailableBoatData,
    error: boatError,
    isLoading: boatLoading,
    isFetching,
  } = useAllAvailableBoatQuery();

  useEffect(() => {
    if (allAvailableBoatData) {
      const filteredPending = (
        allAvailableBoatData?.boatAvailabilityRequest || []
      ).filter((req) => req.status === "pending");
      setPendingData(filteredPending);
    }
  }, [allAvailableBoatData]);

  if (boatLoading || isFetching) {
    return <Loader />;
  }

  const handleDelete = async (id) => {
    try {
      const data = await deleteBoat(id).unwrap();
      if (data.success) {
        toast.success(data.message);
      }
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete boat.");
      console.error("Failed to delete:", err);
    }
  };

  if (boatError) {
    return (
      <div className="text-center py-4 text-danger">
        Failed to load pending requests. Please try again.
      </div>
    );
  }

  return (
    <>
      <div className="charter-your-boat-card d-flex flex-column justify-content-center">
        {pendingData.length === 0 ? (
          <div className="text-center my-4">
            <h5>No pending requests found at the moment.</h5>
          </div>
        ) : (
          <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-2 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
            {pendingData.map((request, idx) => (
              <div key={request.id || idx}>
                <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative tournament-box">
                  <div className="charter-your-boat-img-card">
                    <img
                      src={
                        request?.boat?.images?.[0] || "/default-boat-image.png"
                      }
                      alt={request?.boat?.boat || "Boat image"}
                    />
                  </div>
                  <div
                    className="delete-icon position-absolute cursor-pointer"
                    onClick={() => handleDelete(request.id)}
                  >
                    <IoTrashOutline />
                  </div>
                  <div className="charter-your-boat-name d-flex flex-column w-100">
                    <div className="charter-your-boat-row d-flex justify-content-between">
                      <div>{request?.boat?.boat || "N/A"}</div>
                      <div
                        className={`charter-your-boat-status status-${request?.status?.toLowerCase()}`}
                      >
                        {request?.status || "N/A"}
                      </div>
                    </div>
                    <div
                      className="charter-your-boat-details mt-2"
                      style={{ cursor: "pointer", color: "#0584fa" }}
                      onClick={() => handleSeeDetails(request)}
                    >
                      See Details Here
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <ToastContainer />
    </>
  );
};

export default PendingRequest;
