import InputField from "../../UI/InputField";

const EventDetails = ({ eventId, goBack }) => {
  const staticTeamMembers = ["Ali Khan", "Sara Ahmed", "John Doe"];

  return (
    <div className="container mt-4">
      <button className="btn btn-secondary mb-4" onClick={goBack}>
        Back
      </button>

      <div className="row mb-3 mx-0">
        <div className="col-lg-6">
          <h5 className="mb-3">Basic Information</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <InputField label="First Name" value="Ali" />
            </div>
            <div className="col-md-6">
              <InputField label="Last Name" value="Mazhar" />
            </div>
            <div className="col-md-12">
              <InputField label="Payment Status" value="Paid" />
            </div>
            <div className="col-md-12">
              <InputField label="Event Name" value="Fly Zone Challenge" />
            </div>
          </div>

          <div className="col-md-12 mt-4">
            <h5>Team Members</h5>
            <div className="row check-bg-color">
              {staticTeamMembers.map((member, idx) => (
                <div className="row mb-1" key={idx}>
                  <div className="col-1 d-flex justify-content-center align-items-center p-0">
                    <div className="circle"></div>
                  </div>
                  <div className="col-11 ps-1">{member}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-6 mt-4 mt-lg-0">
          <div className="mb-3">
            <img
              src="/assets/images/sample-event.jpg"
              alt="Event"
              className="object-fit-cover w-100 h-100 rounded"
              style={{ maxHeight: "400px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
