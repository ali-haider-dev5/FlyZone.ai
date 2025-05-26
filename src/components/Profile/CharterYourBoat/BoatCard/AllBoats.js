import { useState, useEffect } from "react";
import { IoTrashOutline } from "react-icons/io5";
import Modal from "../../../Modal";
import Select from "../../../Select";
import { toast, ToastContainer } from "react-toastify";
import { useAvailableBoatMutation } from "../../../../features/charterYourBoat/api";
import { useGetAllTournamentEventForAdminMutation } from "../../../../features/tournaments/api";

const AllBoats = ({
  boats,
  handleDelete,
  handleSeeDetails,
  checkType,
  refetchBoats,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedBoatId, setSelectedBoatId] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [price, setPrice] = useState("");
  const [availableBoat, { isLoading }] = useAvailableBoatMutation();
  const [getAllTournamentEvents, { data: eventData }] =
    useGetAllTournamentEventForAdminMutation();
  const userOptions = eventData?.tournaments?.map((event) => ({
    value: event.id,
    label: event.name,
  }));

  useEffect(() => {
    getAllTournamentEvents();
  }, []);

  const handleOpenModal = (boatId) => {
    setSelectedBoatId(boatId);
    setIsModalVisible(true);
  };

  const handleConfirmAvailability = async () => {
    if (!selectedBoatId || !selectedEvent || !price) {
      toast.error("All fields are required!");
      return;
    }
    const payload = {
      boatId: selectedBoatId,
      eventId: selectedEvent.value,
      price: parseFloat(price),
    };

    try {
      const data = await availableBoat(payload).unwrap();
      if (data.success) {
        toast.success(data.message);
      }
      refetchBoats();
      setIsModalVisible(false);
      setSelectedBoatId(null);
      setSelectedEvent(null);
      setPrice("");
    } catch (error) {
      toast.error("Failed to update boat availability.");
    }
  };

  return (
    <>
      <Modal
        show={isModalVisible}
        onHide={() => setIsModalVisible(false)}
        centered
        size="md"
        handleClose={() => setIsModalVisible(false)}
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
            </div>
          </div>

          <div className="d-flex justify-content-center gap-3">
            <button
              className="btn btn-secondary"
              onClick={() => setIsModalVisible(false)}
            >
              Cancel
            </button>
            <button
              className=" btn-available"
              onClick={handleConfirmAvailability}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Confirm"}
            </button>
          </div>
        </div>
      </Modal>
      {/* New Boats */}

      <div className="charter-your-boat-card d-flex flex-column justify-content-center">
        <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-2 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
          {boats?.map((boat, idx) => (
            <div key={boat.id || idx}>
              <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative mb-2">
                {checkType === "pending" && (
                  <div
                    className="delete-icon position-absolute cursor-pointer"
                    onClick={() => handleDelete(boat.id)}
                  >
                    <IoTrashOutline />
                  </div>
                )}

                <div className="charter-your-boat-img-card">
                  <img src={boat.images[0]} alt="Boat" />
                </div>

                <div className="charter-your-boat-name d-flex flex-column w-100">
                  <div className="charter-your-boat-row d-flex justify-content-between">
                    <div className="charter-your-boat-date">
                      {boat.boatName}
                    </div>
                    <div
                      className={`charter-your-boat-status status-${boat?.status}`}
                    >
                      {boat?.status?.charAt(0).toUpperCase() +
                        boat?.status?.slice(1)}
                    </div>
                  </div>

                  <div
                    className="mt-2 charter-your-boat-details"
                    onClick={() => handleSeeDetails(boat)}
                  >
                    See Details Here
                  </div>

                  <div
                    className={`mt-2 boat-btn ${
                      boat?.status !== "approved"
                        ? "disabled-style"
                        : "cursor-pointer"
                    }`}
                    onClick={
                      boat?.status === "approved"
                        ? () => handleOpenModal(boat.id)
                        : undefined
                    }
                    style={{
                      pointerEvents:
                        boat?.status !== "approved" ? "none" : "auto",
                      opacity: boat?.status !== "approved" ? 0.6 : 1,
                    }}
                    aria-disabled={boat?.status !== "approved"}
                  >
                    Change Availability
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*  Availables Request */}
      {checkType === "approved" && (
        <div className="charter-your-boat-card d-flex flex-column justify-content-center">
          <h2>All Available Request</h2>
          <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-2 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
            {boats?.map((boat, idx) => (
              <div key={boat.id || idx}>
                <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative mb-2">
                  {checkType === "pending" && (
                    <div
                      className="delete-icon position-absolute cursor-pointer"
                      onClick={() => handleDelete(boat.id)}
                    >
                      <IoTrashOutline />
                    </div>
                  )}

                  <div className="charter-your-boat-img-card">
                    <img src={boat.images[0]} alt="Boat" />
                  </div>

                  <div className="charter-your-boat-name d-flex flex-column w-100">
                    <div className="charter-your-boat-row d-flex justify-content-between">
                      <div className="charter-your-boat-date">
                        {boat.boatName}
                      </div>
                      <div
                        className={`charter-your-boat-status status-${boat?.status}`}
                      >
                        {boat?.status?.charAt(0).toUpperCase() +
                          boat?.status?.slice(1)}
                      </div>
                    </div>

                    <div
                      className="mt-2 charter-your-boat-details"
                      onClick={() => handleSeeDetails(boat)}
                    >
                      See Details Here
                    </div>

                    <div
                      className={`mt-2 boat-btn ${
                        boat?.status !== "approved"
                          ? "disabled-style"
                          : "cursor-pointer"
                      }`}
                      onClick={
                        boat?.status === "approved"
                          ? () => handleOpenModal(boat.id)
                          : undefined
                      }
                      style={{
                        pointerEvents:
                          boat?.status !== "approved" ? "none" : "auto",
                        opacity: boat?.status !== "approved" ? 0.6 : 1,
                      }}
                      aria-disabled={boat?.status !== "approved"}
                    >
                      Change Availability
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ToastContainer />
    </>
  );
};

export default AllBoats;
