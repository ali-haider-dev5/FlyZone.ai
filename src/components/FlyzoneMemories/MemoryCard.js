import React, { useState } from "react";
import { FaRegHeart, FaHeart, FaRegComment } from "react-icons/fa";
import { PiShareFatBold } from "react-icons/pi";
import {
  FaFacebookSquare,
  FaTwitterSquare,
  FaLinkedin,
  FaPinterestSquare,
  FaWhatsappSquare,
} from "react-icons/fa";
export const MemoryCard = ({
  image,
  likes = 0,
  comments = 0,
  shares = 0,
  onInteract,
  fetchSocialEvents,
  onCommentClick,
}) => {
  const [liked, setLiked] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [showPlatforms, setShowPlatforms] = useState(false);
  
  const handleLikeClick = () => {
    if (!liked) {
      onInteract("like");
      fetchSocialEvents();
      setLiked(true);
    }
  };

  const handleCommentClick = () => {
    onInteract("comment");
    fetchSocialEvents();
    setShowComment(!showComment);
    onCommentClick();
  };

  const handleShareClick = (platform) => {
    onInteract("share");
    fetchSocialEvents();

    const encodedUrl = encodeURIComponent(image);
    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case "pinterest":
        shareUrl = `https://pinterest.com/pin/create/button/?url=${encodedUrl}`;
        break;
      case "whatsapp":
        shareUrl = `https://api.whatsapp.com/send?text=${encodedUrl}`;
        break;
      case "instagram":
        alert(
          "Instagram doesn't support direct sharing. Please manually upload the image to Instagram."
        );
        return;
      default:
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }

    setShowPlatforms(false); // Hide icons after clicking
  };

  return (
    <div className="memories-card d-flex flex-column justify-content-center align-items-center">
      <div className="memories-image" onClick={onCommentClick}>
        <img src={image} alt="Memory" loading="lazy" />
      </div>
      <div className="post-content d-flex flex-row justify-content-end align-items-center">
        <div
          className="px-2 d-flex flex-row justify-content-center align-items-center gap-1"
          style={{ cursor: "pointer" }}
          onClick={handleLikeClick}
          title="Like"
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
          title="Comment"
        >
          <FaRegComment color="black" size={24} />
          {/* <div>{comments}</div> */}
        </div>

        <div className="position-relative px-2 d-flex flex-row justify-content-center align-items-center gap-1">
          <div
            style={{ cursor: "pointer" }}
            onClick={() => setShowPlatforms(!showPlatforms)}
            title="Share"
          >
            <PiShareFatBold color="black" size={24} />
          </div>

          {showPlatforms && (
            <div
              className="position-absolute d-flex gap-2 p-2 bg-white shadow"
              style={{
                bottom: "120%",
                right: 0,
                borderRadius: "8px",
                zIndex: 10,
              }}
            >
              <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("facebook")}
                title="Facebook"
              >
                <FaFacebookSquare size={24} color="#4267B2" />
              </div>
              <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("twitter")}
                title="Twitter"
              >
                <FaTwitterSquare size={24} color="#1DA1F2" />
              </div>
              <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("linkedin")}
                title="LinkedIn"
              >
                <FaLinkedin size={24} color="#0077B5" />
              </div>
              <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("pinterest")}
                title="Pinterest"
              >
                <FaPinterestSquare size={24} color="#E60023" />
              </div>
              <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("whatsapp")}
                title="WhatsApp"
              >
                <FaWhatsappSquare size={24} color="#25D366" />
              </div>
              
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
