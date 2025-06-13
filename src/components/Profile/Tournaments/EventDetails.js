import { useEffect, useState } from "react";
import InputField from "../../UI/InputField";
import { useGetMyRegisterationsForTournamentMutation } from "../../../features/Registration/api";
import Modal from "../../../components/Modal";
import PaymentForm from "../../../components/PaymentForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const EventDetails = ({ eventId, goBack }) => {
  const [eventData, setEventData] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [getRegistrations] = useGetMyRegisterationsForTournamentMutation();
  const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PAYMENT);

  useEffect(() => {
    if (!eventId) return;

    const fetchData = async () => {
      try {
        const response = await getRegistrations(eventId).unwrap();
        const registration = response.eventRegistrations[0];

        setEventData(registration);
        setTeamMembers(registration?.teamMembers);
      } catch (error) {
        console.error("Failed to fetch registration:", error);
      }
    };

    fetchData();
  }, [eventId]);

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
              <InputField
                label="First Name"
                value={eventData?.user?.firstName}
              />
            </div>
            <div className="col-md-6">
              <InputField label="Last Name" value={eventData?.user?.lastName} />
            </div>

            <div className="col-md-6">
              <InputField
                label="Event Name"
                value={eventData?.event.name || "N/A"}
              />
            </div>
            <div className="col-md-6">
              <InputField
                label="Paid Fee"
                value={`${eventData?.paidEventFee} ${eventData?.currency}`}
              />
            </div>
            <div className="col-md-6">
              <InputField
                label="Event Fee"
                value={`${eventData?.registerationEventFee} ${eventData?.currency}`}
              />
            </div>
            <div className="col-md-6">
              <InputField
                label="Boat Fee"
                value={`${eventData?.registerationEventBoatFee || 0} ${
                  eventData?.currency
                }`}
              />
            </div>
            <div className="col-md-12">
              {eventData?.paymentStatus === "pending" ? (
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="btn btn-primary"
                >
                  Pay Now
                </button>
              ) : (
                <InputField
                  label="Payment Status"
                  value={eventData?.paymentStatus}
                />
              )}
            </div>
          </div>

          {showPaymentModal && (
            <Modal
              show={showPaymentModal}
              handleClose={() => setShowPaymentModal(false)}
              header={true}
              headerTitle="Complete Payment"
              footer={false}
              centered={true}
              size="lg"
            >
              <Elements stripe={stripePromise}>
                <PaymentForm
                  boatPrice={eventData?.registerationEventBoatFee}
                  eventPrice={eventData?.registerationEventFee}
                  boatId={eventData?.boat?.id}
                  registrationId={eventData?.registrationId}
                  eventId={eventData?.event?.id}
                />
              </Elements>
            </Modal>
          )}

          <div className="col-md-12 mt-4">
            <h5>Team Members</h5>
            <div className="row check-bg-color">
              {teamMembers.map((member, idx) => (
                <div className="row mb-1" key={idx}>
                  <div className="col-1 d-flex justify-content-center align-items-center p-0">
                    <div className="circle"></div>
                  </div>
                  <div className="col-11 ps-1">
                    {member?.firstName} {member?.lastName}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-6 mt-4 mt-lg-0">
          <div className="mb-3">
            <img
              src={eventData?.event.imageURL || ""}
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
