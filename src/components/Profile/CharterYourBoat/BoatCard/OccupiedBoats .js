// OccupiedBoats.js
import { IoTrashOutline } from "react-icons/io5";

const OccupiedBoats = ({ boats, handleDelete, handleSeeDetails }) => {


  return (
    <div className="charter-your-boat-card d-flex flex-column justify-content-center">
      {boats?.length === 0 ? (
        <div className="text-center my-4">
          <h5>No occupied boats available</h5>
        </div>
      ) : (
        <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-2 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
          {boats.map((boat, idx) => (
            <div key={boat.id || idx}>
              <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative tournament-box"> {/* Assuming 'tournament-box' is a relevant style */}
                <div className="charter-your-boat-img-card">
                  <img src={boat.images?.[0] || '/default-boat-image.png'} alt={boat.boatName || "Boat"} />
                </div>
                <div
                  className="delete-icon position-absolute cursor-pointer" 
                  onClick={() => handleDelete(boat.id)}
                >
                  <IoTrashOutline />
                </div>
                <div className="charter-your-boat-name d-flex flex-column w-100">
                  <div className="charter-your-boat-row d-flex justify-content-between">
                    <div>{boat.boatName || "N/A"}</div> {/* Display actual boat name */}
                    {/* Occupied boats usually have event dates, ensure 'events' array and its structure is correct */}
                    {/* <div className="charter-your-boat-date">
                      {boat.events?.[0]?.startDate 
                        ? new Date(boat.events[0].startDate).toLocaleDateString("en-GB") 
                        : "N/A"}
                    </div> */}
                  </div>
                  {/* Example of showing event info if available for occupied boats */}
                  {boat.events && boat.events.length > 0 && (
                     <div className="charter-your-boat-row d-flex justify-content-between">
                        <div><small>Event: {boat.events[0].name}</small></div>
                        <div>
                            <small>
                                {new Date(boat.events[0].startDate).toLocaleDateString("en-GB")} - {new Date(boat.events[0].endDate).toLocaleDateString("en-GB")}
                            </small>
                        </div>
                    </div>
                  )}
                  <div
                    className="charter-your-boat-details mt-2" // Added mt-2
                    style={{ cursor: "pointer", color: "#0584fa" }}
                    onClick={() => handleSeeDetails(boat)}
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
  );
};

export default OccupiedBoats;