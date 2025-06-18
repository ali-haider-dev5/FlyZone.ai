import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import { useGetOneUserMutation } from "../../features/user/api";
import { formatDateRange } from "../../utils/helpers";
import Line from "../../assets/images/line.png";
import Avatar from "react-avatar";
import Modal from "../../components/Modal";
import "../../assets/css/profile.css";
import { Helmet } from "react-helmet";
import { useGetTournamentEventByIdMutation } from "../../features/tournaments/api";
import { useAddTeamMemebersForTournamentMutation } from "../../features/Registration/api";

export default function Invite() {
  const memberProfile = useSelector((state) => state?.user?.user?.id);
  const location = useLocation();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const token = localStorage.getItem("authToken");
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get("event");
  const captainId = searchParams.get("captainId");
  const [getUserProfile] = useGetOneUserMutation();
  const [addTeamMembers] = useAddTeamMemebersForTournamentMutation();
  const [getEventDetail] = useGetTournamentEventByIdMutation();
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (memberProfile) {
      setSelectedOptions([{ label: "You", value: memberProfile }]);
    }
  }, [memberProfile]);

  useEffect(() => {
    if (!id || !captainId || !token) return;
    const fetchData = async () => {
      try {
        const profileRes = await getUserProfile({ token, id: captainId });
        if (profileRes?.data?.user) {
          setUserProfile(profileRes.data.user);
        }

        const eventRes = await getEventDetail(id);

        if (eventRes?.data?.success) {
          setEvent(eventRes.data.tournament);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddMembers = async () => {
    const memberIds = selectedOptions.map((opt) => opt.value);

    if (memberIds.length === 0) {
      toast.warn("Please select at least one team member before adding!");
      return;
    }

    try {
      const response = await addTeamMembers({
        eventId: event?.id,
        memberIds,
      }).unwrap();

      if (response?.success) {
        toast.success(response.message);
        setSelectedOptions([]);
        setShowConfirmation(false);
        setTimeout(() => {
          navigate("/profile/detail");
        }, 1000);
      } else {
        toast.error("Failed to add members.");
      }
    } catch (error) {
      console.error("Add member error:", error);
      toast.error("Something went wrong while adding members.");
    }
  };

  if (loading || !event || !userProfile) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "50vh" }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  return (
    <>
      <Helmet>
        <title> Team Invitation | FlyZone</title>
        <meta
          name="description"
          content="FlyZone powers sports and businesses with tailored IT, AI, and data solutions—enhancing operations, engagement, security, and long-term competitive growth."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/about-us" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="container layout-space py-5">
        <div className="bg-white shadow-lg rounded-4 p-4 px-md-5">
          <h2 className="mb-4 text-center text-primary fw-bold">
            {" "}
            Team Invitation
          </h2>

          {/* Captain Info */}
          <div className="d-flex flex-column align-items-center text-center ">
            <Avatar
              size="100"
              name={event?.name}
              src={event?.imageURL}
              className="shadow-sm mb-3"
            />
            <div className="text-center">
              <img src={Line} alt="line" width={200} />
            </div>
            <h4 className="mb-1">{event?.name}</h4>
            <p className="fw-semibold text-primary">
              {formatDateRange(event?.startDate, event?.endDate)}
            </p>
          </div>
          {/* Action Buttons */}
          <div className="text-center mt-2">
            <button
              onClick={() => setShowConfirmation(true)}
              className="btn btn-outline-primary btn-lg px-4"
            >
              Accept Invitation
            </button>
          </div>

          <Modal
            show={showConfirmation}
            handleClose={() => setShowConfirmation(false)}
            handleSave={handleAddMembers}
            header={true}
            footer={true}
            headerTitle="Confirm Invitation"
            saveText="Yes, Join"
          >
            <p className="fw-semibold text-center mb-0">
              Are you sure you want to join this team?
            </p>
          </Modal>
        </div>

        <ToastContainer />
      </div>
    </>
  );
}
