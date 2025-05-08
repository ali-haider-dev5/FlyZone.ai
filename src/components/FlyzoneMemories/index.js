import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FlyzoneMemoriesWrpper, CommentWrpper } from "./style";
import Select from "../../components/Select";
import {
  useGetSocialEventsMutation,
  useUpdateSocialEventMutation,
} from "../../features/FlyzoneMemories/api";
import { Modal } from "react-bootstrap";
import { MemoryCard } from "./MemoryCard";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import Avatar from "react-avatar";

export default function FlyzoneMemories() {
  const navigate = useNavigate();
  const [getData] = useGetSocialEventsMutation();
  const [updateSocialEvent] = useUpdateSocialEventMutation();
  const [memories, setMemories] = useState([]);
  const [activeCommentEvent, setActiveCommentEvent] = useState(null);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const [newComment, setNewComment] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const currentUser = useSelector((state) => state.user.user);

  const [optionsData] = useState([
    { name: "Chub Cay Open 2025" },
    { name: "Chub Cay Invitational 2025" },
  ]);

  const [selectedOption, setSelectedOption] = useState({
    value: "Chub Cay Open 2025",
    label: "Chub Cay Open 2025",
  });

  const optionsDataEvents = optionsData.map((x) => ({
    value: x.name,
    label: x.name,
  }));

  const handleDropdownChange = (selected) => {
    setSelectedOption(selected);
  };

  const handleOpenCommentModal = (event) => {
    setActiveCommentEvent(event);
    setShowCommentModal(true);
  };

  const handleCloseCommentModal = () => {
    setActiveCommentEvent(null);
    setShowCommentModal(false);
  };

  const openImageModal = (src) => {
    setActiveImage(src);
    setShowImageModal(true);
  };
  const closeImageModal = () => {
    setShowImageModal(false);
    setActiveImage(null);
  };

  // const fetchSocialEvents = useCallback(async () => {
  //   try {
  //     const response = await getData();
  //     const data = response?.data?.socialEvents;
  //     setMemories(Array.isArray(data) ? data : []);
  //   } catch (error) {
  //     console.error("Failed to fetch social events:", error);
  //   }
  // }, [getData]);

  const fetchSocialEvents = async () => {
    try {
      const response = await getData();
      const data = response?.data?.socialEvents;
      setMemories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch social events:", error);
    }
  };

  useEffect(() => {
    fetchSocialEvents();
  }, [activeCommentEvent]);

  const handleInteractionUpdate = async (eventId, type, likedByUser) => {
    const action = type === "like" ? (likedByUser ? "unlike" : "like") : type;

    const payload = {
      userId,
      action,
    };

    try {
      await updateSocialEvent({ id: eventId, data: payload });
      fetchSocialEvents();
    } catch (error) {
      console.error("Failed to update interaction:", error);
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim() || submittingComment) return;
    setSubmittingComment(true);
    try {
      const response = await updateSocialEvent({
        id: activeCommentEvent.id,
        data: { userId, comment: newComment.trim() },
      });
      const { data } = response;
      console.log(data);
      if (data.success) {
        const updatedComments = data?.socialEvent?.comments;
        setMemories((ms) =>
          ms.map((e) =>
            e.id === activeCommentEvent.id
              ? { ...e, comments: updatedComments }
              : e
          )
        );

        setActiveCommentEvent((prev) =>
          prev.id === data.socialEvent.id
            ? { ...prev, comments: updatedComments }
            : prev
        );

        setNewComment("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingComment(false);
    }
  };
  const handleNavigate = () => {
    const slug = selectedOption.value.toLowerCase().replace(/\s+/g, "-");
    navigate(`/tournaments/${slug}/gallery`);
  };

  return (
    <FlyzoneMemoriesWrpper>
      <div className="flyzone-memories">
        <div className="container-xxl d-flex flex-column justify-content-center align-items-center">
          <div className="d-flex flex-column flex-lg-row w-100 justify-content-between  ">
            <div onClick={handleNavigate} className="memories-heading">
              <h1 className="leaderboard-h1">
                <span>Flyzone Memories</span>
              </h1>
              <p>
                Every great performance starts with the right foundation. At
                Flyzone, we provide the technology that powers excellence in
                sports and entertainment
              </p>
            </div>
            <div
              onClick={(e) => e.stopPropagation()}
              className="memories-dropdown-container"
            >
              <Select
                options={optionsDataEvents}
                value={selectedOption}
                onChange={handleDropdownChange}
                placeholder="Select Tournament"
              />
            </div>
          </div>
          <div className="memories-grid">
            {memories
              .filter((e) => e.eventName === selectedOption.value)
              .map((event) => (
                <MemoryCard
                  key={event.id}
                  image={event.imageURL}
                  likes={event.likes.length}
                  comments={event.comments.length}
                  shares={event.shares}
                  likedByUser={event.likes.includes(userId)}
                  onInteract={(type, liked) =>
                    handleInteractionUpdate(event.id, type, liked)
                  }
                  onCommentClick={() => handleOpenCommentModal(event)}
                  // onImageClick={() => openImageModal(event.imageURL)}
                />
              ))}
          </div>
          <button
            className="btn btn-outline-primary see-all-btn"
            onClick={handleNavigate}
          >
            See All
          </button>
        </div>
      </div>

      <Modal
        show={showCommentModal}
        onHide={handleCloseCommentModal}
        size="xl"
        centered
        dialogClassName="comment-modal"
      >
        <Modal.Body className="d-flex flex-column p-3 position-relative">
          <div className="d-flex justify-content-end mb-2">
            <IoCloseCircleOutline
              size={24}
              color="#0771EF"
              onClick={handleCloseCommentModal}
              style={{ cursor: "pointer" }}
            />
          </div>
          <CommentWrpper>
            <div className="h-100 d-flex flex-column flex-lg-row gap-2">
              <div className="comment-image flex-fill">
                <img
                  src={activeCommentEvent?.imageURL}
                  alt="Event"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="comment-main d-flex flex-column justify-content-between">
                <div className="comment-header d-flex flex-row">
                  <div className="comment-title-main">
                    <div className="comment-title">Comments</div>
                    <div className="comment-paragraph">
                      {activeCommentEvent?.comments.length || 0} comments
                    </div>
                  </div>
                </div>

                <div className="all-comments">
                  {activeCommentEvent?.comments &&
                  activeCommentEvent.comments.length > 0 ? (
                    activeCommentEvent.comments.map((comment, idx) => (
                      <div
                        key={idx}
                        className="single-comment d-flex flex-column"
                      >
                        <div className="d-flex flex-row justify-content-start align-items-center gap-3">
                          <Avatar
                            size="30"
                            name={comment.user?.firstName}
                            src={comment.user?.imageUrl}
                            round={true}
                          />
                          <div className="profile-name">
                            {comment.user?.firstName} {comment.user?.lastName}
                          </div>
                          <div className="comment-time">
                            {new Date(comment.createdAt).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </div>
                        </div>
                        <div className="comment-text text-start">
                          {comment.comment}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center">
                      Be the first one to comment
                    </div>
                  )}
                </div>

                <div className="comment-text-field d-flex flex-column justify-content-center">
                  <textarea
                    className="add-comment"
                    placeholder="Type your comment here"
                    rows={2}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <div className="comment-banner d-flex flex-row justify-content-end">
                    <button
                      className="w-100"
                      onClick={handleSubmitComment}
                      disabled={submittingComment || !newComment.trim()}
                    >
                      <span className="ms-auto">Send</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </CommentWrpper>
        </Modal.Body>
      </Modal>

      <Modal
        show={showImageModal}
        onHide={closeImageModal}
        centered
        dialogClassName="gallery-modal"
      >
        <Modal.Body className="text-center p-0">
          {activeImage && (
            <img
              src={activeImage}
              alt="Preview"
              className="img-fluid"
              style={{ borderRadius: "4px" }}
            />
          )}
        </Modal.Body>
      </Modal>
    </FlyzoneMemoriesWrpper>
  );
}
