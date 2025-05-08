import React, { useState, useEffect, Suspense } from "react";
import { FaRegHeart, FaHeart, FaRegComment } from "react-icons/fa";
import { PiShareFatBold } from "react-icons/pi";
import {
  FaFacebookSquare,
  FaTwitterSquare,
  FaLinkedin,
  FaPinterestSquare,
  FaWhatsappSquare,
} from "react-icons/fa";

const Loader = () => (
  <div className="d-flex justify-content-center align-items-center w-100 h-100">
    <div className="spinner-border text-primary" role="status"></div>
  </div>
);
const ImageWithLoader = ({ src, alt, className = "", ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`position-relative ${className} h-100`}>
      {!isLoaded && (
        <div className="position-absolute top-50 start-50 translate-middle">
          <Loader />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className=" img-fluid "
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 0.3s ease-in-out",
        }}
        {...props}
      />
    </div>
  );
};
export const MemoryCard = ({
  image,
  likes = 0,
  onInteract,
  onCommentClick,
  likedByUser = false,
}) => {
  const [liked, setLiked] = useState(likedByUser);
  const [showComment, setShowComment] = useState(false);
  const [showPlatforms, setShowPlatforms] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLikeClick = () => {
    onInteract("like", liked);
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };
  const handleCommentClick = () => {
    setShowComment(!showComment);
    setShowComment((prev) => !prev);
    onCommentClick();
  };

  useEffect(() => {
    setLiked(likedByUser);
  }, [likedByUser]);

  const handleShareClick = (platform) => {
    onInteract("share");

    const encodedUrl = encodeURIComponent(image);

    console.log(encodedUrl);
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

    setShowPlatforms(false);
  };

  return (
    <div className="memories-card d-flex flex-column justify-content-center align-items-center">
      <div
        className="memories-image"
        onClick={onCommentClick}
        style={{ minHeight: "200px" }}
      >
        <Suspense fallback={<Loader />}>
          <ImageWithLoader src={image} alt="Memory" />
        </Suspense>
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
          <div>{likeCount}</div>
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
              {/* <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("twitter")}
                title="Twitter"
              >
                <FaTwitterSquare size={24} color="#1DA1F2" />
              </div> */}
              {/* <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("linkedin")}
                title="LinkedIn"
              >
                <FaLinkedin size={24} color="#0077B5" />
              </div> */}
              <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("pinterest")}
                title="Pinterest"
              >
                <FaPinterestSquare size={24} color="#E60023" />
              </div>
              {/* <div
                style={{ cursor: "pointer" }}
                onClick={() => handleShareClick("whatsapp")}
                title="WhatsApp"
              >
                <FaWhatsappSquare size={24} color="#25D366" />
              </div> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
