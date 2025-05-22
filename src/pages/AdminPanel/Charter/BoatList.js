function getStatusClass(status) {
  switch (status) {
    case "rejected":
      return "status-rejected";
    case "pending":
      return "status-pending";
    case "approved":
      return "status-approved";
    default:
      return "";
  }
}

const BoatList = ({ boats, onSeeDetails, listType }) => {
  if (!boats || boats.length === 0) {
    return (
      <div
        className="d-flex justify-content-center align-items-center w-100"
        style={{ minHeight: "300px" }}
      >
        <p className="text-center fs-5">
          No boats found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column">
      <div className="charter-your-boat-card d-flex flex-column justify-content-center">
        <div className="charter-your-boat-container mb-2 d-flex flex-column flex-lg-row gap-4 align-content-center flex-nowrap flex-lg-wrap flex-md-wrap text-center">
          {boats.map((entry) => {
            let boatDetails;
            let boatDisplayName;
            let boatDisplayImages;
            if (listType === "tournament") {
              boatDetails = entry.boat;
              boatDisplayName = boatDetails?.boat;
              boatDisplayImages = boatDetails?.images;
            } else {
              boatDetails = entry;
              boatDisplayName = boatDetails?.boatName || "N/A";
              boatDisplayImages = boatDetails?.images[0] || [];
            }

            const statusValue = entry.status;
            const mainImage = boatDisplayImages;

            return (
              <div key={entry.id || boatDetails?.id}>
                <div className="charter-your-boat-sub-card d-flex flex-column align-items-center position-relative mb-4">
                  <div className="charter-your-boat-img-card">
                    {mainImage ? (
                      <img src={mainImage} alt={boatDisplayName} />
                    ) : (
                      <div className="no-image-placeholder">No Image</div>
                    )}
                  </div>
                  <div className="charter-your-boat-name d-flex flex-column w-100">
                    <div className="charter-your-boat-row d-flex justify-content-between">
                      <div>{boatDisplayName}</div>
                      <div
                        className={`charter-your-boat-date ${getStatusClass(
                          statusValue
                        )}`}
                      >
                        {statusValue}
                      </div>
                    </div>
                    <div
                      className="charter-your-boat-details"
                      style={{ cursor: "pointer", color: "#0584fa" }}
                      onClick={() => onSeeDetails(entry)}
                    >
                      See Details Here
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BoatList;
