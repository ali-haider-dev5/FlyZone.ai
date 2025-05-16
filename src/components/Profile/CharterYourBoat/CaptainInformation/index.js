import React, { useEffect, useState } from "react";
import { CaptainInformationWrapper } from "./style";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";
import {
  useGetOneBoatQuery,
  useStatusBoatMutation,
} from "../../../../features/charterYourBoat/api";
import EditBoatForm from "../EditBoatForm";
import Avatar from "react-avatar";
import Select from "../../../../components/Select";
import { useSelector, useDispatch } from "react-redux";
import { selectUser } from "../../../../features/user/userSlice";
import Modal from "../../../../components/Modal";
import { toast, ToastContainer } from "react-toastify";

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

const CaptainInformation = ({ boat, handleBack, refetchBoats }) => {
  const status = [
    {
      id: 1,
      name: "Pending",
    },
    {
      id: 2,
      name: "Accepted",
    },
    {
      id: 3,
      name: "Rejected",
    },
  ];
  const [updateStatus] = useStatusBoatMutation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { data, error, isLoading, refetch } = useGetOneBoatQuery(boat?.id, {
    skip: !boat?.id,
  });
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [eventDetail, setEventDetail] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const { user } = useSelector(selectUser);
  const dispatch = useDispatch();
  const [rejectionComment, setRejectionComment] = useState("");
  const [pendingStatusUpdate, setPendingStatusUpdate] = useState(null);

  useEffect(() => {
    if (data?.listing) {
      setEventDetail(data.listing);
    }
  }, [data]);

  useEffect(() => {
    if (boat?.id) {
      refetch();
    }
  }, [boat?.id, refetch]);

  if (!eventDetail) return null;
  const userOptions = status.map((user) => ({
    value: user.id,
    label: user.name,
  }));
const handleStatusUpdate = async (selectedOption) => {
  setSelectedOptions(selectedOption);

  // If rejected, open modal and exit early
  if (selectedOption?.label === "Rejected") {
    setPendingStatusUpdate(selectedOption);
    setIsModalVisible(true);
    return;
  }

  // Handle accepted / pending directly
  await submitStatusUpdate(selectedOption.label, ""); // no comment
};

const handleRejectionSubmit = async () => {
  if (!pendingStatusUpdate) return;

  await submitStatusUpdate(pendingStatusUpdate.label, rejectionComment);

  // Reset modal state after submit
  setIsModalVisible(false);
  setRejectionComment("");
  setPendingStatusUpdate(null);
};

const submitStatusUpdate = async (statusLabel, rejectionComment) => {
  try {
    const response = await updateStatus({
      data: { status: statusLabel, rejectionComment },
      id: eventDetail?.id,
    });

    dispatch(setCharterBoats(response?.listings));
    refetchBoats();
    refetch();

    toast.success(`Status updated to "${statusLabel}" successfully.`);
  } catch (error) {
    console.error("Error updating status", error);
    toast.error("Failed to update status. Please try again.");
  }
};

  return (
    <CaptainInformationWrapper>
      <ToastContainer/>
      <Modal
        show={isModalVisible}
        onHide={() => setIsModalVisible(false)}
        centered
        size="md"
        handleClose={() => setIsModalVisible(false)}
      >
        <div>
          <h5>Rejection Comment</h5>
          <textarea
            rows="4"
            value={rejectionComment}
            onChange={(e) => setRejectionComment(e.target.value)}
            placeholder="Enter reason for rejection"
            className="w-100 p-2 border border-gray-300 rounded mt-4"
          />
          <div className="d-flex justify-content-center mt-3 gap-3">
            <button className="btn btn-primary" onClick={handleRejectionSubmit}>
              Submit
            </button>
          </div>
        </div>
      </Modal>

      {user?.role !== "admin" ? (
        <div className="text-end">
          <button
            className="btn btn-outline-primary load-more-btnn"
            onClick={() => setEditMode(!editMode)}
          >
            Edit Your Boat
          </button>
        </div>
      ) : (
        <>
          <div className="d-flex justify-content-end">
            <Select
              options={userOptions}
              onChange={handleStatusUpdate}
              value={userOptions.find(
                (opt) => opt.label === eventDetail.status
              )}
              placeholder="Choose Status..."
              disableWidth={false}
            />
          </div>
        </>
      )}
      {editMode ? (
        <>
          <EditBoatForm eventInfo={eventDetail} handleBack={handleBack} />
        </>
      ) : (
        <>
          <div>
            <h5 className="fw-bold mb-3">Captain's Information</h5>
            <div className="row mb-4">
              <div className="col-12 col-lg-6 captain-img p-2 d-flex align-items-center justify-content-center">
                <Avatar
                  size="100%"
                  name={eventDetail?.user?.name}
                  src={eventDetail?.user?.imageUrl}
                  round={false}
                  className="captain-avatar"
                />
              </div>

              <div className="col-12 col-lg-6 row p-2">
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      label="Captain Name"
                      value={eventDetail?.user?.name}
                      placeholder="Write Captain Name"
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Phone No."
                      value={eventDetail?.user?.phoneNo}
                      placeholder="Write Phone Number"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      label="Email"
                      value={eventDetail?.user?.email}
                      placeholder="Write Your Email"
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Address"
                      value={eventDetail?.user?.address}
                      placeholder="Write Your Address"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <InputField
                      label="Charter Price"
                      value={`$${eventDetail?.pricing ?? 0} per day`}
                      placeholder="$320 per day"
                      className="form-gradient"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-lg-6 row">
                <h5>Basic Information</h5>
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      label="Boat Name"
                      value={eventDetail?.boatName}
                      placeholder="Write Boat Name"
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Boat ID"
                      value={eventDetail?.id}
                      placeholder="Boat ID"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <InputField
                      label="Status"
                      value={eventDetail?.occupied ? "Occupied" : "Available"}
                      placeholder="occupied"
                    />
                  </div>
                  <div className="col-md-6">
                    <InputField
                      label="Tournament"
                      placeholder="Chub Cay Classic"
                      value={eventDetail?.events[0]?.name}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <InputField
                      label="Comments"
                      value={eventDetail?.comments}
                      placeholder="comments"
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
                ].map((section, idx) => (
                  <div className="col-md-12" key={idx}>
                    <h5>{section.title}</h5>
                    <div className="row check-bg-color">
                      {section.list?.map((item, i) => (
                        <div className="row" key={i}>
                          <div className="col-2 d-flex justify-content-center align-items-center">
                            <div className="circle"></div>
                          </div>
                          <div className="col-10">{item}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="col-12 col-lg-6">
                {/* Main Image */}
                {eventDetail?.images?.length > 0 && (
                  <div className="col-12">
                    <img
                      src={eventDetail.images[0]}
                      alt="Main Boat"
                      className="object-fit-cover w-100 h-100 rounded"
                    />
                  </div>
                )}

                {/* Sub Images */}
                {eventDetail?.images?.length > 1 && (
                  <div className="row py-2">
                    {eventDetail.images.slice(1).map((img, idx) => (
                      <div className="boat-sub-img col-4" key={idx}>
                        <img
                          src={img}
                          alt={`Boat ${idx + 2}`}
                          className="rounded w-100 h-100 object-fit-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </CaptainInformationWrapper>
  );
};

export default CaptainInformation;
