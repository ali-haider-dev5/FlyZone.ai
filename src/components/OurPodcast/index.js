import React, { useEffect, useState, useCallback } from "react";
import OurPodcastWrapper from "./style";
import {
  useGetPodcastsMutation,
  useAddCommentMutation,
} from "../../features/podcasts/api";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Avatar from "react-avatar";

// Assets
import CommmentProfile from "../../assets/images/comment-profile.png";
import UpArrow from "../../assets/icons/up-arrow.svg";
import BoldIcons from "../../assets/icons/bold-icon.svg";
import ItalicIcon from "../../assets/icons/italic-icon.svg";
import CutIcon from "../../assets/icons/cut-icon.svg";
import AttachFilesIcon from "../../assets/icons/attach-file.svg";
import LinkIcon from "../../assets/icons/link-icon.svg";
import SmileIcon from "../../assets/icons/smile-icon.svg";

const OurPodcast = () => {
  const { t } = useTranslation();
  const [getData] = useGetPodcastsMutation();
  const [podcasts, setPodcasts] = useState([]);
  const [selectedPodcast, setSelectedPodcast] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [addComment] = useAddCommentMutation();
  const [commentText, setCommentText] = useState("");
  const userData = useSelector((state) => state.user?.user);

  const fetchPodcasts = useCallback(async () => {
    try {
      const response = await getData();
      const data = response?.data?.podcasts;
      if (Array.isArray(data)) {
        setPodcasts(data);
      } else {
        setPodcasts([]);
      }
    } catch (error) {
      console.error("Failed to fetch podcasts:", error);
    }
  }, [getData]);

  useEffect(() => {
    fetchPodcasts();
  }, [fetchPodcasts]);

  useEffect(() => {
    if (podcasts.length && selectedPodcast === null) {
      setSelectedPodcast(podcasts[podcasts.length - 1]);
    }
  }, [podcasts, selectedPodcast]);

  useEffect(() => {
    if (!selectedPodcast) return;
    const updated = podcasts.find((p) => p.id === selectedPodcast.id);
    if (updated && updated !== selectedPodcast) {
      setSelectedPodcast(updated);
    }
  }, [podcasts, selectedPodcast]);

  const latestFour = podcasts.slice(-4);
  const otherPodcasts = latestFour
    .filter((p) => p.id !== selectedPodcast?.id)
    .reverse();

  useEffect(() => {
    const intervalId = setInterval(fetchPodcasts, 60 * 1000);
    return () => clearInterval(intervalId);
  }, [fetchPodcasts]);

  const handleSendComment = async () => {
    if (!commentText.trim() || isSending) return;

    const newComment = {
      podcastId: selectedPodcast.id,
      userId: userData?.id,
      comment: commentText.trim(),
    };

    setIsSending(true);

    try {
      await addComment(newComment).unwrap();
      setCommentText("");
      fetchPodcasts();
    } catch (error) {
      console.error("Failed to add comment:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <OurPodcastWrapper>
      <div className="our-podcast-main text-center d-flex flex-column justify-content-center align-items-center">
        <div className="container">
          <h1 className="leaderboard-h1 mb-4">
            {t("turnIntro")} <span>{t("ourPodcast")}</span>
          </h1>
          <p>{t("prodcastPara")}</p>
        </div>

        <div className="podcast-container container-lg d-flex flex-column flex-xl-row">
          {selectedPodcast && (
            <div className="podcast-video">
              {/* <video key={selectedPodcast?.podcastUrl} controls>
                <source src={selectedPodcast.podcastUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video> */}
              <iframe
                src={selectedPodcast.podcastUrl}
                key={selectedPodcast?.podcastUrl}
                frameborder="0"
                // allow="autoplay; encrypted-media"
                allowfullscreen
                title={selectedPodcast.title}
              />
            </div>
          )}

          <div className="comment-main d-flex flex-column">
            <div className="comment-header d-flex flex-row">
              <div className="comment-title-main ">
                <div className="comment-title">{t("comments")}</div>
                <div className="comment-paragraph">
                  {selectedPodcast?.commentCount || 0} {t("comments")}
                </div>
              </div>
            </div>

            <div className="all-comments">
              {selectedPodcast?.comments &&
              selectedPodcast.comments.length > 0 ? (
                selectedPodcast.comments.map((comment, idx) => (
                  <div key={idx} className="single-comment d-flex flex-column">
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
                        {new Date(comment.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    <div className="comment-text text-start">
                      {comment.comment}
                    </div>
                  </div>
                ))
              ) : (
                <div className=" no-comments text-center p-4">
                  {t("firstcomment")}
                </div>
              )}
            </div>

            <div className="comment-text-field d-flex flex-column justify-content-center">
              <textarea
                className="add-comment"
                placeholder={t("typecomment")}
                rows={2}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <div className="comment-banner d-flex flex-row justify-content-end">
                <div className="d-flex flex-row align-items-center gap-2 gap-lg-4">
                  <button
                    className="w-100"
                    onClick={handleSendComment}
                    disabled={isSending}
                  >
                    <span className="ms-auto">{t("send")}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {otherPodcasts.length > 0 && (
          <div className="podcast-tiles d-flex container-lg flex-column flex-md-row justify-content-around align-items-center">
            {otherPodcasts.map((tile) => (
              <div
                key={tile.id}
                className="tile position-relative"
                onClick={() => setSelectedPodcast(tile)}
                style={{ cursor: "pointer" }}
              >
                <iframe
                  src={tile.podcastUrl}
                  frameBorder="0"
                  allowFullScreen
                  title={tile.title}
                  style={{ pointerEvents: "none" }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </OurPodcastWrapper>
  );
};

export default OurPodcast;
