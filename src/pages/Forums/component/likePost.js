import React, { useState } from "react";
import { FaThumbsUp, FaRegThumbsUp } from "react-icons/fa"; // Thumbs icons
const LikedButton = ({ commentId, replyId, isLiked, initialCount, onLikeToggle }) => {
  console.log(initialCount,"initialCount")
  const [liked, setLiked] = useState(isLiked);
  const [likeCount, setLikeCount] = useState(initialCount);

  const handleClick = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount(prev => prev + 1);
      onLikeToggle(commentId, true, replyId);
    }
  };

  return (
    <div
      className={`like-button d-flex align-items-center border rounded-pill px-3 py-1 gap-2 ${liked ? "liked" : "not-liked"}`}
      onClick={handleClick}
      style={{
        cursor: liked ? "not-allowed" : "pointer",
        opacity: liked ? 1 : 1,
        userSelect: "none",
      }}
    >
      {liked ? <FaThumbsUp size={18} /> : <FaRegThumbsUp size={18} />}
      <span className="fw-medium">{likeCount}</span>
    </div>
  );
};


export default LikedButton;
