import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import {
  useGetOneUserMutation,
  useAddMemeberMutation,
  useGetEventBySlugMutation,
} from "../../features/user/api";
import { formatDateRange } from "../../utils/helpers";
import Line from "../../assets/images/line.png";
import Avatar from "react-avatar";
import Modal from "../../components/Modal";
import "../../assets/css/profile.css";
import { Helmet } from "react-helmet";
export default function Invite() {
  const memberProfile = useSelector((state) => state?.user?.user?.id);
  const location = useLocation();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [setUserProfile] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const token = localStorage.getItem("authToken");
  const searchParams = new URLSearchParams(location.search);
  const slug = searchParams.get("event");
  const captainId = searchParams.get("captainId");
  const [getUserProfile] = useGetOneUserMutation();
  const [addMember] = useAddMemeberMutation();
  const [getEventDetail] = useGetEventBySlugMutation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await getUserProfile({ token, id: captainId });
        if (profileRes?.data?.user) {
          setUserProfile(profileRes.data.user);
        }

        const eventRes = await getEventDetail(slug);
        if (eventRes?.data?.success) {
          setEvent(eventRes.data.tournament);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleAddMembers = async () => {
    try {
      if (!event || !memberProfile) {
        toast.warning("Missing required information.");
        return;
      }

      const data = {
        eventId: event.id,
        captainId,
        teamMemberIds: [memberProfile],
      };

      const response = await addMember({ data, token });
      if (response?.data?.success) {
        toast.success(response.data.message);
        setShowConfirmation(false);
        setTimeout(() => {
          navigate("/profile/detail");
        }, 1000);
      } else {
        toast.error("Failed to join the team.");
      }
    } catch (err) {
      console.error("Error adding member:", err);
    }
  };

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
