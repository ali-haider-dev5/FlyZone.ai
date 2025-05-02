import React, { useState } from "react";
import { FaRegHeart, FaHeart, FaRegComment } from "react-icons/fa";
import { PiShareFatBold } from "react-icons/pi";

export const MemoryCard = ({
  image,
  likes = 0,
  comments = 0,
  shares = 0,
  onInteract,
  fetchSocialEvents,
  onCommentClick,
  onImageClick,
}) => {
  const [liked, setLiked] = useState(false);
  const [showComment, setShowComment] = useState(false);

  const handleLikeClick = () => {
    if (!liked) {
      onInteract("like");
      setLiked(true);
    }
  };

  const handleCommentClick = () => {
    onInteract("comment");
    setShowComment(!showComment);
    onCommentClick();
  };

  const handleShareClick = () => {
    onInteract("share");

    const encodedUrl = encodeURIComponent(image);
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="memories-card d-flex flex-column justify-content-center align-items-center">
      <div className="memories-image">
        <img
          src={image}
          alt="Memory"
          loading="lazy"
          style={{ cursor: "pointer" }}
          onClick={() => onImageClick()}
        />
      </div>
      <div className="post-content d-flex flex-row justify-content-end align-items-center">
        <div
          className="px-2 d-flex flex-row justify-content-center align-items-center gap-1"
          style={{ cursor: "pointer" }}
          onClick={handleLikeClick}
        >
          {liked ? (
            <FaHeart color="red" size={24} />
          ) : (
            <FaRegHeart color="black" size={24} />
          )}
          <div>{likes}</div>
        </div>
        <div
          className="px-2 d-flex flex-row justify-content-center align-items-center gap-1"
          style={{ cursor: "pointer" }}
          onClick={handleCommentClick}
        >
          <FaRegComment color="black" size={24} />
          <div>{comments}</div>
        </div>
        <div
          className="px-2 d-flex flex-row justify-content-center align-items-center gap-1"
          style={{ cursor: "pointer" }}
          onClick={handleShareClick}
        >
          <PiShareFatBold color="black" size={24} />
        </div>
      </div>
    </div>
  );
};
