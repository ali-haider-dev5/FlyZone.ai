import React, { useState, useEffect, useRef } from "react";
import Avatar from "react-avatar";
import EmojiPicker from "emoji-picker-react";
import { BsEmojiWink } from "react-icons/bs";
import { IoIosAttach } from "react-icons/io";

export default function CommentInput({
  user,
  value,
  onChange,
  onKeyDown,
  onSubmit,
  isLoading,
  imageHandler,
  placeholder = "Type something...",
}) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef(null);
  const emojiButtonRef = useRef(null);

  const toggleEmojiPicker = () => {
    setShowEmojiPicker((prev) => !prev);
  };

  const handleEmojiClick = (emojiData) => {
    const emoji = emojiData.emoji;
    const newValue = value + emoji;
    onChange({ target: { value: newValue } });
  };

  const handleSubmitClick = () => {
    onSubmit();
    setShowEmojiPicker(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target) &&
        emojiButtonRef.current &&
        !emojiButtonRef.current.contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="mt-lg-0 mt-2 py-3 px-3 " data-label="Quote">
      <div className="d-flex align-items-start gap-3">
        <Avatar
          src={user?.imageUrl}
          size="40"
          name={user?.firstName}
          round={true}
        />
        <div className="flex-grow-1 position-relative w-100">
          <div className="bg-light comennt-bar d-flex align-items-center px-3 py-2 border position-relative">
            <input
              className="form-control border-0 bg-transparent shadow-none px-0 py-1"
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              onKeyDown={onKeyDown}
              style={{ resize: "none", overflow: "hidden", height: "32px" }}
            />

            <button
              type="button"
              className="btn btn-link p-0 ms-2"
              onClick={toggleEmojiPicker}
              ref={emojiButtonRef}
            >
              <BsEmojiWink size={18} className="text-dark" />
            </button>

            <label className="btn btn-link p-0 ms-2 m-0">
              <IoIosAttach size={20} className="text-dark" />
              <input type="file" onChange={imageHandler} hidden />
            </label>

            <button
              className="btn btn-primary send-btn-color ms-2"
              onClick={handleSubmitClick}
              disabled={isLoading}
            >
              {isLoading ? "Uploading..." : "Send"}
            </button>
          </div>

          {showEmojiPicker && (
            <div
              ref={emojiPickerRef}
              style={{
                position: "absolute",
                bottom: "50px",
                right: "10px",
                zIndex: 1000,
              }}
            >
              <EmojiPicker onEmojiClick={handleEmojiClick} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
