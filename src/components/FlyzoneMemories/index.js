import React, { useState, useEffect, useCallback } from "react";
import { FlyzoneMemoriesWrpper, CommentWrpper } from "./style";
import Select from "../../components/Select";
import {
  useGetSocialEventsMutation,
  useUpdateSocialEventMutation,
} from "../../features/FlyzoneMemories/api";
import { Modal, Button } from "react-bootstrap";
import { MemoryCard } from "./MemoryCard";
import Avatar from "react-avatar";
import { IoCloseCircleOutline } from "react-icons/io5";

export default function FlyzoneMemories() {
  const [getData] = useGetSocialEventsMutation();
  const [memories, setMemories] = useState([]);
  const [updateSocialEvent] = useUpdateSocialEventMutation();
  const [activeCommentEvent, setActiveCommentEvent] = useState(null);
  const [showCommentModal, setShowCommentModal] = useState(false);

  const [optionsData, setOptionData] = useState([
    // { name: "Chub Cay Classic 2025" },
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

  useEffect(() => {
    const defaultOption = optionsData.find(
      (item) => item.name === "Chub Cay Open 2025"
    );
    if (defaultOption) {
      setSelectedOption({
        value: defaultOption.name,
        label: defaultOption.name,
      });
    }
  }, [optionsData]);

  const fetchSocialEvents = useCallback(async () => {
    try {
      const response = await getData();
      const data = response?.data?.socialEvents;
      if (Array.isArray(data)) {
        setMemories(data);
      } else {
        setMemories([]);
      }
    } catch (error) {
      console.error("Failed to fetch podcasts:", error);
    }
  }, [getData]);

  useEffect(() => {
    fetchSocialEvents();
  }, [fetchSocialEvents]);

  const handleInteractionUpdate = async (eventId, type) => {
    const updatedMemories = memories.map((event) => {
      if (event.id === eventId) {
        const updatedEvent = { ...event };

        const updatedData = {
          likes: type === "like" ? event.likes + 1 : event.likes,
          comment: type === "comment" ? event.comments + 1 : event.comments,
          share: type === "share" ? event.shares + 1 : event.shares,
        };

        updateSocialEvent({
          id: eventId,
          data: updatedData,
        });
        fetchSocialEvents();

        return updatedEvent;
      }
      return event;
    });

    setMemories(updatedMemories);
  };

  return (
    <FlyzoneMemoriesWrpper>
      <div className="flyzone-memories">
        <div className="container-xxl d-flex flex-column justify-content-center align-items-center">
          <div className="d-flex flex-column flex-lg-row ">
            <div className="memories-heading d-flex flex-column justify-content-center">
              <h1 className="leaderboard-h1">
                <span>Flyzone Memories</span>
              </h1>
              <p className="pe-lg-5">
                Every great performance starts with the right foundation. At
                Flyzone, we provide the technology that powers excellence in
                sports and entertainment
              </p>
            </div>
            <div className="memories-dropdown-container">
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
              ?.filter((event) => event.eventName === selectedOption.value)
              .map((event) => (
                <MemoryCard
                  key={event.id}
                  image={event.imageURL}
                  likes={event.likes}
                  comments={event.comments}
                  shares={event.shares}
                  onInteract={(type) => handleInteractionUpdate(event.id, type)}
                  fetchSocialEvents={fetchSocialEvents}
                  onCommentClick={() => handleOpenCommentModal(event)}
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
                          <div className="comment-title">comments</div>
                          <div className="comment-paragraph">0 comments</div>
                        </div>
                      </div>

                      <div className="all-comments">
                        {/* <div className="single-comment d-flex flex-column">
                          <div className="d-flex flex-row justify-content-start align-items-center gap-3">
                            <Avatar
                              size="30"
                              name={"sameen"}
                              src={null}
                              round={true}
                            />
                            <div className="profile-name">Sameen Mubashar</div>
                            <div className="comment-time"></div>
                          </div>
                          <div className="comment-text text-start">Hey</div>
                        </div> */}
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
                              <span className="ms-auto">send</span>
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
    </FlyzoneMemoriesWrpper>
  );
}
