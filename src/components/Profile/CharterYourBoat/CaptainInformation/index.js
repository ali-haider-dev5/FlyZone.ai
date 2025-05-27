import { useEffect, useState } from "react";
import { CaptainInformationWrapper } from "./style";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";
import {
  useGetOneBoatQuery,
  useStatusBoatMutation,
} from "../../../../features/charterYourBoat/api";
import { useUpdateAvailabilityRequestMutation } from "../../../../features/AvailableRequest/api";
import { useGetAvailabilityRequestByIdQuery } from "../../../../features/AvailableRequest/api";
import { useDispatch } from "react-redux";
import EditBoatForm from "../EditBoatForm";
import Select from "../../../../components/Select";
import Modal from "../../../../components/Modal";
import { toast } from "react-toastify";
import { Loader } from "../../../Loader";
import { setCharterBoats } from "../../../../features/charterYourBoat/charterYourBoatSlice";

const InputField = ({
  label,
  type = "text",
  placeholder,
  value,
  children,
  className = "",
  extraProps = {},
}) => (
  <InputWrapper>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        value={value || ""}
        readOnly
        className={className}
        {...extraProps}
      />
    )}
  </InputWrapper>
);

const CaptainInformation = ({
  boat,
  handleBack,
  refetchBoats,
  listType,
  isAdmin,
}) => {
  const dispatch = useDispatch();
  const [updateBoatStatus] = useStatusBoatMutation();
  const [updateAvailableStatus] = useUpdateAvailabilityRequestMutation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [eventDetail, setEventDetail] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [rejectionComment, setRejectionComment] = useState("");
  const [pendingStatusUpdate, setPendingStatusUpdate] = useState(null);

  const isTournament = listType === "tournament";
  const idForQuery = boat?.id;

  const {
    data: tournamentData,
    isLoading: loadingTournament,
    isFetching: fetchingTournament,
    refetch: refetchTournament,
  } = useGetOneBoatQuery(idForQuery, { skip: isTournament });

  const {
    data: availableData,
    isLoading: loadingAvailable,
    isFetching: fetchingAvailable,
    refetch: refetchAvailable,
  } = useGetAvailabilityRequestByIdQuery(idForQuery, { skip: !isTournament });

  console.log(isTournament);
  const data = isTournament
    ? availableData?.boatAvailabilityRequest
    : tournamentData?.listing;
  const isLoading = isTournament ? loadingAvailable : loadingTournament;
  const isFetching = isTournament ? fetchingAvailable : fetchingTournament;
  const refetch = isTournament ? refetchAvailable : refetchTournament;

  useEffect(() => {
    if (data) setEventDetail(data);
  }, [data]);

  const userOptions = [
    { value: 1, label: "pending" },
    { value: 2, label: "approved" },
    { value: 3, label: "rejected" },
  ];

  const handleStatusUpdate = async (selectedOption) => {
    if (!selectedOption) return;
    if (selectedOption.label === "rejected") {
      setPendingStatusUpdate(selectedOption);
      setIsModalVisible(true);
      return;
    }
    await submitStatusUpdate(selectedOption.label, "");
  };

  const handleRejectionSubmit = async () => {
    if (!pendingStatusUpdate) return;
    setIsSubmitting(true);
    await submitStatusUpdate(pendingStatusUpdate.label, rejectionComment);
    setIsModalVisible(false);
    setRejectionComment("");
    setPendingStatusUpdate(null);
    setIsSubmitting(false);
  };

  const submitStatusUpdate = async (statusLabel, comment) => {
    const idToUpdate = eventDetail?.id;
    try {
      const payload = { status: statusLabel, rejectionComment: comment };
      const mutationFunc = isTournament
        ? updateAvailableStatus
        : updateBoatStatus;

      const response = await mutationFunc({ data: payload, id: idToUpdate });
      if (response.data) {
        toast.success(`Status updated to "${statusLabel}" successfully.`);
        dispatch(setCharterBoats(response.data.listings));
        refetchBoats();
        refetch();
      }
    } catch (err) {
      console.error("Error updating status", err);
      toast.error("Failed to update status. Please try again.");
    }
  };

  if (isLoading || isFetching) return <Loader />;
  if (!eventDetail) return <p>No boat data available.</p>;

  const displayImage =
    eventDetail?.images?.[0] || eventDetail?.boat?.images?.[0];

  return (
    <>
      <CaptainInformationWrapper>
        <Modal
          show={isModalVisible}
          onHide={() => setIsModalVisible(false)}
          centered
          size="md"
        >
          <div>
            <h5>Rejection Comment</h5>
            <textarea
              rows="4"
              value={rejectionComment}
              onChange={(e) => setRejectionComment(e.target.value)}
              placeholder="Enter reason for rejection"
              className="w-100 p-2 border border-gray-300 rounded mt-4 mb-3"
            />
            <div className="d-flex justify-content-center mt-3 gap-3">
              <button
                className="btn btn-outline-secondary"
                onClick={() => setIsModalVisible(false)}
              >
                Cancel
              </button>
              <button
                className="btn load-more-btn btn-outline-primary"
                onClick={handleRejectionSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Rejection"}
              </button>
            </div>
          </div>
        </Modal>

        {isAdmin ? (
          <div className="d-flex justify-content-end mb-4">
            <Select
              options={userOptions}
              onChange={handleStatusUpdate}
              value={userOptions.find(
                (opt) => opt.label === eventDetail?.status
              )}
              placeholder="Choose Status..."
              disableWidth={false}
            />
          </div>
        ) : (
          <div className="text-end">
            <button
              className="btn btn-outline-primary load-more-btn mb-3"
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? "Cancel Edit" : "Edit Your Boat"}
            </button>
          </div>
        )}

        {editMode ? (
          <EditBoatForm
            eventInfo={eventDetail}
            listType={listType}
            handleBack={() => {
              setEditMode(false);
              refetch();
            }}
          />
        ) : (
          <div className="row mb-3 mx-2">
            <div className="col-lg-6 row">
              <h5>Basic Information</h5>
              <div className="row">
                {eventDetail?.event?.name && (
                  <div className="col-md-12">
                    <InputField
                      label="Event Name"
                      value={eventDetail.event.name}
                    />
                  </div>
                )}

                {eventDetail?.price && (
                  <div className="col-md-12">
                    <InputField label="Price" value={eventDetail.price} />
                  </div>
                )}

                <div className="col-md-6">
                  <InputField
                    label="Boat Name"
                    value={eventDetail?.boatName || eventDetail?.boat?.boat}
                  />
                </div>
                <div className="col-md-6">
                  <InputField
                    label="Boat ID"
                    value={eventDetail?.id || eventDetail?.boat?.boat}
                  />
                </div>
                <div className="col-md-6">
                  <InputField
                    label="Category"
                    value={
                      eventDetail?.boatCategory || eventDetail?.boat?.category
                    }
                  />
                </div>
                <div className="col-md-6">
                  <InputField
                    label="Comments"
                    value={eventDetail?.comments || eventDetail?.boat?.comments}
                  />
                </div>
              </div>

              {[
                { title: "Fish Types", list: eventDetail?.fishTypes },
                {
                  title: "Fishing Techniques",
                  list: eventDetail?.fishingTechniques,
                },
                { title: "Amenities", list: eventDetail?.amenities },
              ].map(
                (section, idx) =>
                  section.list?.length > 0 && (
                    <div className="col-md-12 mt-3" key={idx}>
                      <h5>{section.title}</h5>
                      <div className="row check-bg-color">
                        {section.list.map((item, i) => (
                          <div className="row mb-1" key={i}>
                            <div className="col-1 d-flex justify-content-center align-items-center p-0">
                              <div className="circle"></div>
                            </div>
                            <div className="col-11 ps-1">{item}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
              )}
            </div>

            <div className="col-12 col-lg-6 mt-3 mt-lg-0">
              {displayImage && (
                <div className="mb-2">
                  <img
                    src={displayImage}
                    alt="Main Boat"
                    className="object-fit-cover w-100 h-100 rounded"
                    style={{ maxHeight: "400px" }}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </CaptainInformationWrapper>
    </>
  );
};

export default CaptainInformation;
