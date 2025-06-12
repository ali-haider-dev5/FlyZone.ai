import { useState, useEffect, useRef } from "react";
import { IoTrashOutline } from "react-icons/io5";
import Modal from "../../../Modal";
import Select from "../../../Select";
import { toast, ToastContainer } from "react-toastify";
import {
  useCreateAvailabilityRequestMutation,
  useGetAvailabilityRequestByuserIdMutation,
  useDeleteAvailabilityRequestMutation,
} from "../../../../features/AvailableRequest/api";
import { useGetAllTournamentEventForAdminMutation } from "../../../../features/tournaments/api";

const AllBoats = ({ boats, handleDelete, handleSeeDetails, checkType }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedBoatId, setSelectedBoatId] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [price, setPrice] = useState("");
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  const [createRequestTrigger, { isLoading: isCreatingAvailability }] =
    useCreateAvailabilityRequestMutation();
  const [deleteAvailabilityRequestTrigger] =
    useDeleteAvailabilityRequestMutation();
  const [getAllTournamentEvents, { data: eventData }] =
    useGetAllTournamentEventForAdminMutation();

  const [
    getAvailabilityByUserId,
    { data: availabileData, isLoading: isLoadingAvailability },
  ] = useGetAvailabilityRequestByuserIdMutation();

  console.log(availabileData);

  const hasFetchedEvents = useRef(false);

  useEffect(() => {
    if (user?.id && !hasFetchedEvents.current) {
      getAllTournamentEvents(user.id);
      hasFetchedEvents.current = true;
    }
  }, [user?.id, getAllTournamentEvents]);

  useEffect(() => {
    getAvailabilityByUserId(user.id);
  }, [user?.id]);

  const userOptions =
    eventData?.tournaments?.map((event) => ({
      value: event.id,
      label: event.name,
    })) || [];

  const refetchAvailabilityData = () => {
    if (user?.id) {
      getAvailabilityByUserId(user.id);
    }
  };

  const handleOpenModal = (boatId) => {
    setSelectedBoatId(boatId);
    setIsModalVisible(true);
  };

  const handleConfirmAvailability = async () => {
    if (!selectedBoatId || !selectedEvent || !price) {
      toast.error("Event and Price fields are required!");
      return;
    }

    const payload = {
      boatId: selectedBoatId,
      eventId: selectedEvent.value,
      price: parseFloat(price),
      listType: "tournament",
    };

    try {
      const responseData = await createRequestTrigger(payload).unwrap();
      if (responseData.success) {
        toast.success(
          responseData.message || "Availability created successfully!"
        );
        refetchAvailabilityData();
        resetModalState();
      } else {
        toast.error(
          responseData.message || "Failed to create boat availability."
        );
      }
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.message ||
          "Failed to create boat availability."
      );
    }
  };

  const resetModalState = () => {
    setIsModalVisible(false);
    setSelectedBoatId(null);
    setSelectedEvent(null);
    setPrice("");
  };

  const handleDeleteAvailable = async (id) => {
    try {
      const responseData = await deleteAvailabilityRequestTrigger(id).unwrap();
      if (responseData) {
        toast.success(
          responseData.message || "Availability request deleted successfully!"
        );
        refetchAvailabilityData();
      }
    } catch (err) {
      toast.error(
        err?.data?.message || "Failed to delete availability request."
      );
    }
  };

  const renderBoatCard = (boatObject, idx) => (
    <div key={boatObject.id || idx}>
      <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative mb-2">
        <div className="charter-your-boat-img-card">
          <img src={boatObject.images[0]} alt="Boat" />
        </div>
        <div className="charter-your-boat-name d-flex flex-column w-100">
          <div className="charter-your-boat-row d-flex justify-content-between">
            <div className="charter-your-boat-date">{boatObject.boatName}</div>
            <div
              className={`charter-your-boat-status status-${boatObject?.status}`}
            >
              {boatObject?.status?.charAt(0).toUpperCase() +
                boatObject?.status?.slice(1)}
            </div>
          </div>
          <div
            className="mt-2 charter-your-boat-details"
            onClick={() => handleSeeDetails(boatObject, "new")}
          >
            See Details Here
          </div>
          <div
            className={`mt-2 boat-btn ${
              boatObject?.status !== "approved"
                ? "disabled-style"
                : "cursor-pointer"
            }`}
            onClick={
              boatObject?.status === "approved"
                ? () => handleOpenModal(boatObject.id)
                : undefined
            }
            style={{
              pointerEvents:
                boatObject?.status !== "approved" ? "none" : "auto",
              opacity: boatObject?.status !== "approved" ? 0.6 : 1,
            }}
            aria-disabled={boatObject?.status !== "approved"}
          >
            Change Availability
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Modal
        show={isModalVisible}
        onHide={resetModalState}
        centered
        size="md"
        handleClose={resetModalState}
      >
        <div>
          <h4 className="mb-3 text-center">
            Availability <span style={{ color: "#0584FA" }}>Status</span>
          </h4>
          <div className="border border-1 p-3 rounded-1 mb-2">
            <div className="mb-3">
              <label className="form-label">Event Name</label>
              <Select
                options={userOptions}
                value={selectedEvent}
                onChange={setSelectedEvent}
                placeholder="Choose Event..."
                disableWidth={false}
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Price</label>
              <input
                type="number"
                className="form-control"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="$500"
              />
              {price && !isNaN(price) && parseFloat(price) > 0 && (
                <div
                  className="text-danger mt-3 "
                  style={{ fontSize: "0.9rem" }}
                >
                  10% platform fee will be deducted. You will receive:{" "}
                  <strong>${(parseFloat(price) * 0.9).toFixed(2)}</strong>
                </div>
              )}
            </div>
          </div>
          <div className="d-flex justify-content-center gap-3">
            <button className="btn btn-secondary" onClick={resetModalState}>
              Cancel
            </button>
            <button
              className="btn-available"
              onClick={handleConfirmAvailability}
              disabled={isCreatingAvailability}
            >
              {isCreatingAvailability ? "Processing..." : "Confirm"}
            </button>
          </div>
        </div>
      </Modal>

      <div className="charter-your-boat-card d-flex flex-column justify-content-center">
        {checkType === "approved" && boats?.length === 0 && (
          <>
            <h3>Free to occupy Boats</h3>
            <div className="charter-your-boat-container mb-2 text-center">
              <div className="charter-your-boats-card d-flex flex-column justify-content-center">
                <div className="charter-your-boats-card-content">
                  <div className="charter-your-boat-empty m-auto d-flex flex-column align-items-center">
                    <div className="charter-your-boat-img"></div>
                    <div className="charter-your-boat-card-text">
                      You have no boats listed for this category.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {boats?.length > 0 && (
          <div className=" charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-2 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
            {boats.map(renderBoatCard)}
          </div>
        )}

        {checkType === "approved" && (
          <>
            <h3>Available Request</h3>
            {/* {availabileData?.boatAvailabilityRequest?.filter(
              (req) => req.status === "pending"
            ).length > 0 ? (
              <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-2 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
                {availabileData.boatAvailabilityRequest.map(
                  (availabilityItem, idx) => (
                    <div key={availabilityItem.id || idx}>
                      <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative mb-2">
                        <div
                          className="delete-icon position-absolute cursor-pointer"
                          onClick={() =>
                            handleDeleteAvailable(availabilityItem.id)
                          }
                        >
                          <IoTrashOutline />
                        </div>
                        <div className="charter-your-boat-img-card">
                          <img
                            src={availabilityItem.boat.images[0]}
                            alt="Boat"
                          />
                        </div>
                        <div className="charter-your-boat-name d-flex flex-column w-100">
                          <div className="charter-your-boat-row d-flex justify-content-between">
                            <div className="charter-your-boat-date">
                              {availabilityItem.boat.boat}
                            </div>
                            <div
                              className={`charter-your-boat-status status-${availabilityItem?.status}`}
                            >
                              {availabilityItem?.status
                                ?.charAt(0)
                                .toUpperCase() +
                                availabilityItem?.status?.slice(1)}
                            </div>
                          </div>
                          <div
                            className="mt-2 charter-your-boat-details"
                            onClick={() =>
                              handleSeeDetails(availabilityItem, "tournament")
                            }
                          >
                            See Details Here
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            ) : (
              checkType === "approved" && (
                <p>No availability requests found for this category.</p>
              )
            )} */}
            {availabileData?.boatAvailabilityRequest?.some(
              (req) => req.status === "pending"
            ) ? (
              <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-2 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
                {availabileData.boatAvailabilityRequest
                  .filter(
                    (availabilityItem) => availabilityItem.status === "pending"
                  )
                  .map((availabilityItem, idx) => (
                    <div key={availabilityItem.id || idx}>
                      <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative mb-2">
                        <div
                          className="delete-icon position-absolute cursor-pointer"
                          onClick={() =>
                            handleDeleteAvailable(availabilityItem.id)
                          }
                        >
                          <IoTrashOutline />
                        </div>
                        <div className="charter-your-boat-img-card">
                          <img
                            src={availabilityItem.boat.images[0]}
                            alt="Boat"
                          />
                        </div>
                        <div className="charter-your-boat-name d-flex flex-column w-100">
                          <div className="charter-your-boat-row d-flex justify-content-between">
                            <div className="charter-your-boat-date">
                              {availabilityItem.boat.boat}
                            </div>
                            <div
                              className={`charter-your-boat-status status-${availabilityItem?.status}`}
                            >
                              {availabilityItem?.status
                                ?.charAt(0)
                                .toUpperCase() +
                                availabilityItem?.status?.slice(1)}
                            </div>
                          </div>
                          <div
                            className="mt-2 charter-your-boat-details"
                            onClick={() =>
                              handleSeeDetails(availabilityItem, "tournament")
                            }
                          >
                            See Details Here
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p>No availability requests found for this category.</p>
            )}
          </>
        )}
      </div>
      <ToastContainer />
    </>
  );
};

export default AllBoats;
