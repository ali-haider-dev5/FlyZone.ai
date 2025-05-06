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

export default function FlyzoneMemories() {
  const navigate = useNavigate();
  const [getData] = useGetSocialEventsMutation();
  const [updateSocialEvent] = useUpdateSocialEventMutation();
  const [memories, setMemories] = useState([]);
  const [activeCommentEvent, setActiveCommentEvent] = useState(null);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [activeImage, setActiveImage] = useState(null);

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

  const fetchSocialEvents = useCallback(async () => {
    try {
      const response = await getData();
      const data = response?.data?.socialEvents;
      setMemories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch social events:", error);
    }
  }, [getData]);

  useEffect(() => {
    fetchSocialEvents();
  }, [fetchSocialEvents]);

  const handleInteractionUpdate = async (eventId, type) => {
    const event = memories.find((e) => e.id === eventId);
    if (event) {
      const updatedData = {
        likes: type === "like" ? event.likes + 1 : event.likes,
        comments: type === "comment" ? event.comments + 1 : event.comments,
        shares: type === "share" ? event.shares + 1 : event.shares,
      };
      await updateSocialEvent({ id: eventId, data: updatedData });
      fetchSocialEvents();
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
                  likes={event.likes}
                  comments={event.comments}
                  shares={event.shares}
                  
                  onInteract={(type) => handleInteractionUpdate(event.id, type)}
                  onCommentClick={() => handleOpenCommentModal(event)}
                  onImageClick={() => openImageModal(event.imageURL)}
                />
              ))}

            <Modal
              show={showCommentModal}
              onHide={handleCloseCommentModal}
              size="xl"
              centered
              dialogClassName="comment-modal"
            >
              <Modal.Body className="d-flex flex-column  p-3 position-relative">
                <div
                  className="d-flex justify-content-end mb-2"
                  style={{ cursor: "pointer" }}
                  onClick={handleCloseCommentModal}
                >
                  <IoCloseCircleOutline size={24} color="#0771EF" />
                </div>
                <CommentWrpper>
                  <div className="h-100  d-flex flex-column flex-lg-row gap-2">
                    <div className="comment-image flex-fill">
                      <img
                        src={activeCommentEvent?.imageURL}
                        alt="Event"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          
                        }}
                      />
                    </div>
                    <div className=" comment-main d-flex flex-column">
                      <div className="comment-header d-flex flex-row">
                        <div className="comment-title-main ">
                          <div className="comment-title">Comments</div>
                          <div className="comment-paragraph">0 comments</div>
                        </div>
                      </div>

                      <div className="all-comments">
                        <div className="text-center">
                          Be the first one to comment
                        </div>
                      </div>

                      <div className="comment-text-field d-flex flex-column justify-content-center">
                        <textarea
                          className="add-comment"
                          placeholder="Type your comment here"
                          rows={2}
                        />
                        <div className="comment-banner d-flex flex-row justify-content-end">
                          <div className="d-flex flex-row align-items-center gap-2 gap-lg-4">
                            <button className="w-100">
                              <span className="ms-auto">Send</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CommentWrpper>
              </Modal.Body>
            </Modal>
          </div>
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
              <div className="comment-main d-flex flex-column">
                <div className="comment-header d-flex flex-row">
                  <div className="comment-title-main">
                    <div className="comment-title">Comments</div>
                    <div className="comment-paragraph">
                      {activeCommentEvent?.comments || 0} comments
                    </div>
                  </div>
                </div>

                <div className="all-comments text-center">
                  {activeCommentEvent?.comments
                    ? /* map actual comments here */
                      null
                    : "Be the first one to comment"}
                </div>

                <div className="comment-text-field d-flex flex-column justify-content-center">
                  <textarea
                    className="add-comment"
                    placeholder="Type your comment here"
                    rows={2}
                  />
                  <div className="comment-banner d-flex flex-row justify-content-end">
                    <button className="w-100">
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
