import React, { useEffect, useState } from "react";
import { CaptainInformationWrapper } from "./style";
import { InputWrapper } from "../../../../pages/AdminPanel/Tournaments/AddEvent/style";
import {
  useGetOneBoatQuery, 
  useStatusBoatMutation, 

} from "../../../../features/charterYourBoat/api";
import EditBoatForm from "../EditBoatForm";
import Select from "../../../../components/Select";
import { useSelector, useDispatch } from "react-redux";
import { selectUser } from "../../../../features/user/userSlice";
import Modal from "../../../../components/Modal";
import { toast, ToastContainer } from "react-toastify";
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

const CaptainInformation = ({ boat, handleBack, refetchBoats, listType }) => { 
  const statusOptionsList = [ 
    { id: 1, name: "pending" },
    { id: 2, name: "approved" },
    { id: 3, name: "rejected" },
  ];

  const [updateBoatStatus] = useStatusBoatMutation();
  // const [updateTournamentRequestStatus] = useUpdateTournamentRequestStatusMutation(); // Replace with your actual hook

  const [isModalVisible, setIsModalVisible] = useState(false);
  const idForQuery = boat?.id;
  const { data, error, isLoading, isFetching, refetch } = useGetOneBoatQuery(
    idForQuery,
    { skip: !idForQuery }
  );

  const [selectedOptions, setSelectedOptions] = useState([]); 
  const [eventDetail, setEventDetail] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const { user } = useSelector(selectUser);
  const dispatch = useDispatch();
  const [rejectionComment, setRejectionComment] = useState("");
  const [pendingStatusUpdate, setPendingStatusUpdate] = useState(null);

  const isTournamentType = listType === "tournament";

  useEffect(() => {
    if (data?.listing) {
      setEventDetail(data.listing);
    } else if (!isLoading && !isFetching && data === null && boat) {
    }
  }, [data, isLoading, isFetching, boat]);

  useEffect(() => {
    if (idForQuery) {
      refetch();
    }
  }, [idForQuery, refetch]);


  if (isLoading || isFetching) return <Loader />;
  if (!eventDetail && !boat) return <p>No boat data available.</p>; 
  const currentDisplayData = eventDetail || boat;
  const userOptions = statusOptionsList.map((s) => ({ 
    value: s.id,
    label: s.name,
  }));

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
    await submitStatusUpdate(pendingStatusUpdate.label, rejectionComment);
    setIsModalVisible(false);
    setRejectionComment("");
    setPendingStatusUpdate(null);
  };

  const submitStatusUpdate = async (statusLabel, currentRejectionComment) => {
    const idToUpdate = currentDisplayData?.id;
    if (!idToUpdate) {
        toast.error("Cannot update status: ID is missing.");
        return;
    }

    try {
      let response;
      const payload = { status: statusLabel, rejectionComment: currentRejectionComment };

      if (isTournamentType) {
        // API call for tournament request status
        // response = await updateTournamentRequestStatus({
        //   data: payload,
        //   id: idToUpdate, // This should be the tournament request ID
        // });
      } else {
        // API call for 'new' boat status
        response = await updateBoatStatus({
          data: payload,
          id: idToUpdate, 
        });
      }
      if (response) {
      toast.success(`Status updated to "${statusLabel}" successfully.`);
         dispatch(setCharterBoats(response.listings));
      }
      refetchBoats(); 
      refetch(); 
    } catch (err) { // Changed from error to err to avoid conflict
      console.error("Error updating status", err);
      toast.error("Failed to update status. Please try again.");
    }
  };
  
  const boatNameForDisplay = isTournamentType ? currentDisplayData?.boat?.boat : currentDisplayData?.boatName;
  const idForDisplay = currentDisplayData?.id; 
  const statusForDisplay = isTournamentType ? currentDisplayData?.boat?.status : currentDisplayData?.status;
  const occupiedForDisplay = isTournamentType ? currentDisplayData?.boat?.occupied : currentDisplayData?.occupied; 
  const commentsForDisplay = isTournamentType ? currentDisplayData?.boat?.comments : currentDisplayData?.comments;
  const imagesForDisplay = isTournamentType ? currentDisplayData?.boat?.images : currentDisplayData?.images;
  const fishTypesForDisplay = isTournamentType ? currentDisplayData?.boat?.fishTypes : currentDisplayData?.fishTypes;
  const fishingTechniquesForDisplay = isTournamentType ? currentDisplayData?.boat?.fishingTechniques : currentDisplayData?.fishingTechniques;
  const amenitiesForDisplay = isTournamentType ? currentDisplayData?.boat?.amenities : currentDisplayData?.amenities;


  return (
    <CaptainInformationWrapper>
      <ToastContainer />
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
            className="w-100 p-2 border border-gray-300 rounded mt-4 mb-3"
          />
          <div className="d-flex justify-content-center mt-3 gap-3">
            <button className="btn btn-outline-secondary " onClick={() => setIsModalVisible(false)}>Cancel</button>
            <button className="btn load-more-btn btn-outline-primary" onClick={handleRejectionSubmit}>
              Submit Rejection
            </button>
          </div>
        </div>
      </Modal>

        <> {/* Removed top-level loader check as it's handled earlier */}
          {user?.role !== "admin" && !isTournamentType && ( 
            <div className="text-end">
              <button
                className="btn btn-outline-primary load-more-btn mb-3"
                onClick={() => setEditMode(!editMode)}
              >
                {editMode ? "Cancel Edit" : "Edit Your Boat"}
              </button>
            </div>
          )}
          {user?.role === "admin" && ( // Admin can update status
            <div className="d-flex justify-content-end mb-4">
              <Select
                options={userOptions}
                onChange={handleStatusUpdate}
                value={userOptions.find(
                  (opt) => opt.label === statusForDisplay 
                )}
                placeholder="Choose Status..."
                disableWidth={false}
              />
            </div>
          )}

          {editMode && !isTournamentType ? ( 
            <EditBoatForm eventInfo={currentDisplayData} handleBack={() => { setEditMode(false); refetch(); }} />
          ) : (
            <>
              <div>
                <div className="row mb-3 mx-2">
                  <div className="col-lg-6 row">
                    <h5>Basic Information</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <InputField
                          label="Boat Name"
                          value={boatNameForDisplay}
                        />
                      </div>
                      <div className="col-md-6">
                        <InputField
                          label={isTournamentType ? "Request ID" : "Boat ID"}
                          value={idForDisplay}
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-12">
                        <InputField
                          label="Occupancy Status" 
                          value={
                            occupiedForDisplay ? "Occupied" : "Available"
                          }
                        />
                      </div>
                    </div>
                     {isTournamentType && currentDisplayData?.event && ( // Show event if tournament
                        <div className="row">
                            <div className="col-md-12">
                                <InputField
                                    label="Tournament"
                                    value={currentDisplayData.event.name}
                                />
                            </div>
                        </div>
                    )}
                    {/* <div className="row">
                      <div className="col-md-12">
                        <InputField
                          label="Charter Price"
                          value={`$${pricingForDisplay ?? 0} per day`}
                          className="form-gradient"
                        />
                      </div>
                    </div> */}
                    <div className="row">
                      <div className="col-md-12">
                        <InputField
                          label="Comments"
                          value={commentsForDisplay}
                        />
                      </div>
                    </div>

                    {[
                      { title: "Fish Types", list: fishTypesForDisplay },
                      { title: "Fishing Techniques", list: fishingTechniquesForDisplay },
                      { title: "Amenities", list: amenitiesForDisplay },
                    ].map((section, idx) => (
                      section.list && section.list.length > 0 && ( // Only render if list has items
                        <div className="col-md-12 mt-3" key={idx}>
                          <h5>{section.title}</h5>
                          <div className="row check-bg-color">
                            {section.list.map((item, i) => (
                              <div className="row mb-1" key={i}> {/* Added mb-1 */}
                                <div className="col-1 d-flex justify-content-center align-items-center p-0"> {/* Adjusted col size */}
                                  <div className="circle"></div>
                                </div>
                                <div className="col-11 ps-1">{item}</div> {/* Adjusted col size and padding */}
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    ))}
                  </div>

                  <div className="col-12 col-lg-6 mt-3 mt-lg-0"> {/* Added margin top for smaller screens */}
                    {imagesForDisplay?.length > 0 && (
                      <div className="mb-2"> {/* Ensure proper class or styling for main image container */}
                        <img
                          src={imagesForDisplay[0]}
                          alt="Main Boat"
                          className="object-fit-cover w-100 h-100 rounded"
                          style={{ maxHeight: '400px' }} // Added max height for main image
                        />
                      </div>
                    )}
                    {imagesForDisplay?.length > 1 && (
                      <div className="row py-2">
                        {imagesForDisplay.slice(1, 4).map((img, idx) => ( // Show up to 3 sub-images
                          <div className="boat-sub-img col-4" key={idx}>
                            <img
                              src={img}
                              alt={`Boat thumbnail ${idx + 1}`}
                              className="rounded w-100 h-100 object-fit-cover"
                              style={{ height: '100px' }} // Fixed height for thumbnails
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
        </>
    </CaptainInformationWrapper>
  );
};

export default CaptainInformation;