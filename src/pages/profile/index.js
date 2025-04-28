<<<<<<< HEAD

import React , {useState} from "react";
import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import ForumImg from "../../assets/images/forum-img.png";
import BlueMarlin from "../../assets/images/blue-marlin.png";
import Camp from "../../assets/images/camp.png";
import ClubClayClassicImage from "../../assets/images/Chub-Cay-Classic.png";
import ChubClayInvitationsImage from "../../assets/images/Chub-Cay-Invitational.png";
import ChubClayOpenImage from "../../assets/images/Chub-Cay-Open.png";
import WestEndMadnessImage from "../../assets/images/West_End_Meatfish_Madness_Compressed__1___1_-removebg.png";
import WestEndMeatfishImage from "../../assets/images/West-End-Meatfish-Mania_large.png";
import Avatar from 'react-avatar';
import { CiCamera } from "react-icons/ci";
=======
import React, { useState, useEffect } from "react";
import Avatar from "react-avatar";
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
import { RiShip2Line } from "react-icons/ri";
import { IoLocationOutline } from "react-icons/io5";
import { MdPhone } from "react-icons/md";
import { useSelector } from "react-redux";
import {
  useGetOneUserMutation,
  useAddMemeberMutation,
  useGetAllUserMutation,
  useDeleteMemeberMutation,
} from "../../features/user/api";
import { IoMdArrowBack } from "react-icons/io";
import { formatDateRange } from "../../utils/helpers";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import { IoTrashOutline } from "react-icons/io5";
import Select from "../../components/Select";
import Button from "../../components/Button";
import { FiPlus, FiX } from "react-icons/fi";
import Line from "../../assets/images/line.png";
import FlyZoneLogo from "../../assets/images/Fly-Zone-Logo.png";
import BurunuBomaLogo from "../../assets/images/BurunuBomaImg.png";
import "../../assets/css/profile.css";

export default function Profile() {
  const userId = useSelector((state) => state?.user?.user.id);
  const token = useSelector((state) => state?.user?.token);
  const [copied, setCopied] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showMemberSelect, setShowMemberSelect] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [GetUserProfile, { isLoading: isFetching }] = useGetOneUserMutation();
  const [users, setUsers] = useState([]);
  const [AddMemeber] = useAddMemeberMutation();
  const [GetAllUser] = useGetAllUserMutation();
  const [DeleteMemeber] = useDeleteMemeberMutation();
  const fetchData = async (shouldUpdateSelectedEvent = false) => {
    try {
      const profileRes = await GetUserProfile({ token, id: userId });
      if (profileRes?.data?.user) {
        setUserProfile(profileRes.data.user);
        if (shouldUpdateSelectedEvent && selectedEvent) {
          const updatedEvent =
            profileRes.data.user.registeredEventsAsCaptain.find(
              (e) => e.eventId === selectedEvent.eventId
            );
          setSelectedEvent(updatedEvent);
        }
      }
      const allUsersRes = await GetAllUser({ token });
      if (allUsersRes?.data?.success) {
        const teamMemberIds =
          selectedEvent?.teamMembersList?.map((member) => member.id) || [];
        const filteredUsers = allUsersRes.data.users.filter(
          (u) =>
            u.id !== selectedEvent?.scoringDetails?.userId &&
            !teamMemberIds.includes(u.id)
        );
        setUsers(filteredUsers);
      }
    } catch (error) {
      toast.error("Error loading data");
      console.error(error);
    }
  };
<<<<<<< HEAD
<<<<<<< HEAD
  const navLinks = {
    West: [
      {
        path: "/tournaments/west-end-meatfish-madness",
        title: "April 24-26, 2025",
        image: WestEndMadnessImage,
        price: "$110",
        mainTitle: "West-end-meatfish-madness",
        width: "245",
      },
      {
        path: "/tournaments/west-end-meatfish-mania",
        title: "May 8-10, 2025",
        image: WestEndMeatfishImage,
        price: "$130",
        mainTitle: "West-end-meatfish-mania",
        width: "215",
      },
    ],
=======

=======
>>>>>>> e2aa5a9 (Add Podcasts video to podcast Component, Developed My Profile and Tournaments for User and Captain)
  const userOptions = users.map((user) => ({
    value: user.id,
    label: `${user.firstName} ${user.lastName}`,
  }));
  const toggleMemberSelection = () => {
    setShowMemberSelect(!showMemberSelect);
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
  };
  const handleAddMembers = async () => {
    try {
      const memberIds = selectedOptions.map((option) => option.value);
      if (memberIds.length === 0) {
        toast.warn("Please select at least one team member before adding!");
        return;
      }
      const data = {
        eventId: selectedEvent.eventId,
        captainId: selectedEvent?.scoringDetails?.userId,
        teamMemberIds: memberIds,
      };
      const response = await AddMemeber({ data, token });
      if (response?.data?.success) {
        toast.success(response.data.message);
        await fetchData(true);
      } else {
        toast.error("Failed to add members.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error adding members!");
    }
  };
  const handleDelete = async (id) => {
    try {
      const data = {
        eventId: selectedEvent.eventId,
        captainId: selectedEvent?.scoringDetails?.userId,
        teamMemberId: id,
      };
      const response = await DeleteMemeber({ data, token });
      if (response?.data?.success) {
        toast.success(response.data.message);
        await fetchData(true);
      } else {
        toast.error("Failed to Delete members.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting members!");
    }
  };
  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };
  const handleBackToProfile = () => {
    setSelectedEvent(null);
  };
  useEffect(() => {
    fetchData();
  }, [userId, selectedEvent]);
  // https://flyzone.ai/
  const inviteLink = selectedEvent?.eventId
    ? `${window.location.origin}/join-team?event=${selectedEvent.eventSlug}&captainId=${userId}`
    : "";
  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    toast.success("Invite link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
  };
  return (
<<<<<<< HEAD
<div className="container layout-space">
  <div className="main-forum-detail-1">
    {/* Profile Section */}
    {!selectedEvent ? (
      <div>
        <div className="d-flex flex-column justify-content-center text-center">
          <div className="d-flex justify-content-center w-full">
            <div className="d-flex justify-content-center w-full flex-column align-items-center">
              <Avatar
                size="120"
                name={userProfile?.firstName}
                src={userProfile?.imageUrl}
                round={true}
              />
            </div>
          </div>
          <h5 className="mt-2">{userProfile?.firstName || "Guest User"}</h5>
          <p>{userProfile?.email}</p>
          <hr />
        </div>

        <div className="details">
          <h5 className="text-left mb-3">Contact Info</h5>
          <div className="d-flex flex-column flex-md-row justify-content-center gap-2 gap-md-5 ps-5 ps-md-5">
            <div className="d-flex flex-grow-1 align-items-center">
              <span className="info-check">
                <RiShip2Line />
              </span>
              <p className="mb-0">{userProfile?.email}</p>
            </div>
            <div className="d-flex flex-grow-1 flex-row align-items-center">
              <span className="info-check">
                <MdPhone />
              </span>
              <p className="mb-0">{userProfile?.phoneNo}</p>
            </div>
            <div className="d-flex flex-grow-1 align-items-center">
              <span className="info-check">
                <IoLocationOutline />
              </span>
              <p className="mb-0">{userProfile?.address}</p>
            </div>
          </div>
<<<<<<< HEAD
          <div>
            <h1>Events</h1>
            <div className="modal-body event-model-container">
              {eventData.map((event, index) => (
                <div key={index} className="event-model-card">
                  <div className="modal-img">
                    <img src={event.image} alt={event.title} width={event.width} />
                  </div>
                  <p className="card-text">{event.title}</p>
                  <div className="event-model-btn">
                    <a href={event.path} className="btn-register">Register</a>
                    <a href={event.path} className="btn-learn-more">Learn More</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h1>Events</h1>
            <div class="container d-flex justify-content-center ">
        <div class="left-body">
          <div class="gallery-container">
            <img
              src={Gallery01}
              alt="Image 1"
              class="image-1"
              onClick={() => openModal(Gallery01)}
            />
            <img
              src={Gallery05}
              alt="Image 2"
              class="image-2"
              onClick={() => openModal(Gallery05)}
            />
            <img
              src={Gallery04}
              alt="Image 3"
              class="image-3"
              onClick={() => openModal(Gallery04)}
            />
            <img
              src={Gallery06}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Gallery06)}
            />
            <img
              src={Image12}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image12)}
            />
            <img
              src={Image16}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image16)}
            />
            <img
              src={Image17}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image17)}
            />
            <img
              src={Image18}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image18)}
            />
          </div>
        </div>

        <div class="right-body">
          <div class="gallery-container">
            <img
              src={Gallery02}
              alt="Image 1"
              class="image-6"
              onClick={() => openModal(Gallery02)}
            />
            <img
              src={Gallery03}
              alt="Image 2"
              class="image-2"
              onClick={() => openModal(Gallery03)}
            />
            <img
              src={Image8}
              alt="Image 3"
              class="image-8"
              onClick={() => openModal(Image8)}
            />
            <img
              src={Image9}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image9)}
            />
            <img
              src={Gallery08}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Gallery08)}
            />

            <img
              src={Image10}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image10)}
            />
            <img
              src={Gallery07}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Gallery07)}
            />
            <img
              src={Image13}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image13)}
            />
            <img
              src={Image14}
              alt="Image 5"
              class="image-5"
              onClick={() => openModal(Image14)}
            />
          </div>
        </div>
      </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
=======
        </div>
        <hr />

        {/* Events as Captain */}
        <div className="d-flex flex-column align-items-left justify-content-left">
          <h5>Events as Captain</h5>
          {userProfile?.registeredEventsAsCaptain.length === 0 ? (
            <p className="text-center">You have not registered for any events!</p>
          ) : (
            <div className="p-3 event-list">
              {userProfile?.registeredEventsAsCaptain?.map((event, index) => (
                <div key={index} className="event-card">
                  <img width={100} alt={event?.imageUrl} src={event?.imageUrl} />
                  <p>{event.eventName}</p>
                  <button
                    className="btn btn-registerr text-decoration-none text-white"
                    onClick={() => handleEventClick(event)}
                  >
                    View Event
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Events as Team Member */}
        <div className="d-flex flex-column align-items-left justify-content-left">
          <h5>Events as Team Member</h5>
          {userProfile?.registeredEventsAsTeamMember.length === 0 ? (
            <p className="text-center">You have not registered for any events!</p>
          ) : (
            <div className="p-3 event-list">
              {userProfile?.registeredEventsAsTeamMember?.map((event, index) => (
                <div key={index} className="event-card">
                  <img width={100} alt={event?.imageUrl} src={event?.imageUrl} />
                  <p>{event.eventName}</p>
                  <button
                    className="btn btn-registerr text-decoration-none text-white"
                    onClick={() => handleEventClick(event)}
                  >
                    View Event
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    ) : (
      <div>
        <div className="d-flex flex-column align-items-left justify-content-left">
          <section>
            <div className="container mt-4 add-z-index overflow-hidden">
              <div className="row">
                <div className="col-sm-12 col-md-12 col-lg-6">
                  <div className="des-container">
                    <IoMdArrowBack
                      className="cursor-pointer fs-1"
                      onClick={handleBackToProfile}
                    />
                    <h2 className="title">{selectedEvent.eventName} Tournament</h2>
                    <div className="des">
                      <img src={Line} alt="line" className="responsive-line" />
                      <p className="text-center fw-bold">
                        {formatDateRange(selectedEvent?.startDate, selectedEvent?.endDate)}
                      </p>
                    </div>
                    <p className="events-para">{selectedEvent?.eventDescription}</p>
                  </div>
                </div>
                <div className="col-sm-12 col-md-12 col-lg-6 d-flex flex-column gap-4 justify-content-center">
                  <div className="d-flex justify-content-center mb-4">
                    {selectedEvent.eventSlug === "burunu-boma" ? (
                      <img src={BurunuBomaLogo} alt="Burunu Boma Logo" width="250" />
                    ) : (
                      <img src={FlyZoneLogo} alt="Fly Zone Logo" width="250" />
                    )}
                  </div>
                  <motion.div
                    className="d-flex justify-content-center mt-0"
                    initial={{ x: "100vw", opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 60,
                      damping: 15,
                      delay: 0.5,
                    }}
                  >
                    <img
                      src={selectedEvent.imageUrl}
                      alt="West End Meatfish Mania"
                      width="220"
                    />
                  </motion.div>
=======
    <div className="container layout-space">
      <div className="main-forum-detail-1">
        {/* Profile Section */}
        {!selectedEvent ? (
          <div>
            <div className="d-flex flex-column justify-content-center text-center">
              <div className="d-flex justify-content-center w-full">
                <div className="d-flex justify-content-center w-full flex-column align-items-center">
                  <Avatar
                    size="120"
                    name={userProfile?.firstName}
                    src={userProfile?.imageUrl}
                    round={true}
                  />
>>>>>>> 9422459 (invitational done)
                </div>
              </div>
              <h5 className="mt-2">{userProfile?.firstName || "Guest User"}</h5>
              <p>{userProfile?.email}</p>
              <hr />
            </div>
            <div className="details">
              <h5 className="text-left mb-3">Contact Info</h5>
              <div className="d-flex flex-column flex-md-row justify-content-center gap-2 gap-md-5 ps-5 ps-md-5">
                <div className="d-flex flex-grow-1 align-items-center">
                  <span className="info-check">
                    <RiShip2Line />
                  </span>
                  <p className="mb-0">{userProfile?.email}</p>
                </div>
                <div className="d-flex flex-grow-1 flex-row align-items-center">
                  <span className="info-check">
                    <MdPhone />
                  </span>
                  <p className="mb-0">{userProfile?.phoneNo}</p>
                </div>
                <div className="d-flex flex-grow-1 align-items-center">
                  <span className="info-check">
                    <IoLocationOutline />
                  </span>
                  <p className="mb-0">{userProfile?.address}</p>
                </div>
              </div>
            </div>
            <hr />
<<<<<<< HEAD

<<<<<<< HEAD
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
=======
=======
>>>>>>> e2aa5a9 (Add Podcasts video to podcast Component, Developed My Profile and Tournaments for User and Captain)
            {/* Events as Captain */}
            <div className="d-flex flex-column align-items-left justify-content-left">
              <h5>Events as Captain</h5>
              {userProfile?.registeredEventsAsCaptain.length === 0 ? (
                <p className="text-center">
                  You have not registered for any events!
                </p>
              ) : (
                <div className="p-3 event-list">
                  {userProfile?.registeredEventsAsCaptain?.map(
                    (event, index) => (
                      <div key={index} className="event-card">
                        <img
                          width={100}
                          alt={event?.imageUrl}
                          src={event?.imageUrl}
                        />
                        <p>{event.eventName}</p>
                        <button
                          className="btn btn-registerr text-decoration-none text-white"
                          onClick={() => handleEventClick(event)}
                        >
                          View Event
                        </button>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
            {/* Events as Team Member */}
            <div className="d-flex flex-column align-items-left justify-content-left">
              <h5>Events as Team Member</h5>
              {userProfile?.registeredEventsAsTeamMember.length === 0 ? (
                <p className="text-center">
                  You have not registered for any events!
                </p>
              ) : (
                <div className="p-3 event-list">
                  {userProfile?.registeredEventsAsTeamMember?.map(
                    (event, index) => (
                      <div key={index} className="event-card">
                        <img
                          width={100}
                          alt={event?.imageUrl}
                          src={event?.imageUrl}
                        />
                        <p>{event.eventName}</p>
                        <button
                          className="btn btn-registerr text-decoration-none text-white"
                          onClick={() => handleEventClick(event)}
                        >
                          View Event
                        </button>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="d-flex flex-column align-items-left justify-content-left">
              <section>
                <div className="container mt-4 add-z-index overflow-hidden">
                  <div className="row">
                    <div className="col-sm-12 col-md-12 col-lg-6">
                      <div className="des-container">
                        <IoMdArrowBack
                          className="cursor-pointer fs-1"
                          onClick={handleBackToProfile}
                        />
                        <h2 className="title">
                          {selectedEvent.eventName} Tournament
                        </h2>
                        <div className="des">
                          <img
                            src={Line}
                            alt="line"
                            className="responsive-line"
                          />
                          <p className="text-center fw-bold">
                            {formatDateRange(
                              selectedEvent?.startDate,
                              selectedEvent?.endDate
                            )}
                          </p>
                        </div>
                        <p className="events-para">
                          {selectedEvent?.eventDescription}
                        </p>
                      </div>
                    </div>
                    <div className="col-sm-12 col-md-12 col-lg-6 d-flex flex-column gap-4 justify-content-center">
                      <div className="d-flex justify-content-center mb-4">
                        {selectedEvent.eventSlug === "burunu-boma" ? (
                          <img
                            src={BurunuBomaLogo}
                            alt="Burunu Boma Logo"
                            width="250"
                          />
                        ) : (
                          <img
                            src={FlyZoneLogo}
                            alt="Fly Zone Logo"
                            width="250"
                          />
                        )}
                      </div>
                      <motion.div
                        className="d-flex justify-content-center mt-0"
                        initial={{ x: "100vw", opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 60,
                          damping: 15,
                          delay: 0.5,
                        }}
                      >
                        <img
                          src={selectedEvent.imageUrl}
                          alt="West End Meatfish Mania"
                          width="220"
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </section>
              <div className="d-flex justify-content-end gap-3">
                {userProfile?.registeredEventsAsTeamMember.length === 0 && (
                  <div className="">
                    <Button
                      startIcon={showMemberSelect ? <FiX /> : <FiPlus />}
                      text={showMemberSelect ? "Cancel" : "Add Members"}
                      onClick={toggleMemberSelection}
                      variant={showMemberSelect ? "danger" : "primary"}
                    />
                  </div>
                )}
                {selectedEvent?.scoringDetails?.userId === userId && (
                  <div className="">
                    <Button
                      onClick={handleCopy}
                      text={copied ? "Copied!" : "Invite Link: Copy"}
                      variant={copied ? "success" : "primary"}
                    />
                  </div>
                )}
              </div>
              {/* Conditionally render Add Members button */}


              {/* Conditionally render Add Members button */}
              {/* {userProfile?.registeredEventsAsTeamMember.length === 0 && (
                <div className="mb-4 text-end">
                  <Button
                    startIcon={showMemberSelect ? <FiX /> : <FiPlus />}
                    text={showMemberSelect ? "Cancel" : "Add Members"}
                    onClick={toggleMemberSelection}
                    variant={showMemberSelect ? "danger" : "primary"}
                  />
                </div>
              )} */}
              {selectedEvent?.scoringDetails?.userId === userId && (
                <div className="container text-end">
                  <Button
                    onClick={handleCopy}
                    text={copied ? "Copied!" : "Invite Link: Copy"}
                    variant={copied ? "success" : "primary"}
                  />
                </div>
              )}
              {showMemberSelect && (
                <div className="p-4 shadow rounded-3 bg-white text-start">
                  <h4 className="mb-3">Select Team Members</h4>
                  <Select
                    isMulti
                    options={userOptions}
                    value={selectedOptions}
                    onChange={setSelectedOptions}
                    placeholder="Choose members..."
                    disableWidth={true}
                  />
                  <div className="d-flex justify-content-end mt-3">
                    <Button
                      startIcon={<FiPlus />}
                      text="Add to Team"
                      onClick={handleAddMembers}
                    />
                  </div>
                </div>
              )}
            </div>
            <div className="d-flex flex-column align-items-start justify-content-start mt-3">
              <h5>Team Members</h5>
              <div className="p-3 event-list">
                {selectedEvent?.teamMembersList?.length > 0 ? (
                  selectedEvent.teamMembersList.map((member, index) => (
                    <div key={index}>
                      <span className="position-relative tournament-box">
                        <div className="text-center mb-3">
                          <Avatar
                            size="100"
                            name={member?.firstName}
                            src={member?.imageUrl}
                            round={false}
                          />
                        </div>
                        {/* Conditionally render the delete icon */}
                        {userProfile?.registeredEventsAsTeamMember.length ===
                          0 && (
                            <div
                              className="delete-icon position-absolute cursor-pointer"
                              onClick={() => handleDelete(member.id)}
                            >
                              <IoTrashOutline />
                            </div>
                          )}

                          <div
                            className="delete-icon position-absolute cursor-pointer"
                            onClick={() => handleDelete(member.id)}
                          >
                            <IoTrashOutline />
                          </div>
                        )}
                        <div>
                          <p>
                            <strong>Name:</strong> {member.firstName}{" "}
                            {member.lastName}
                          </p>
                          <p>
                            <strong>Email:</strong> {member.email}
                          </p>
                          <p>
                            <strong>Role:</strong> Member
                          </p>
                        </div>
                      </span>
                    </div>
                  ))
                ) : (
                  <p>No team members found.</p>
                )}
              </div>
            </div>
            <hr />
            <ToastContainer />
          </div>
        )}
      </div>
    </div>
>>>>>>> 9422459 (invitational done)
  );
}
