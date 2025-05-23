import React, { useState } from "react";
import EmojiPicker from "emoji-picker-react";

export default function EditableCommentBox({
  value,
  onChange,
  onUpdate,
  onCancel,
  imagePreview,
  onImageChange,
  updateLabel = "Update",
}) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleEmojiClick = (emojiData) => {
    onChange(value + emojiData.emoji);
  };

  return (
    <div className="d-flex flex-column gap-2">
      <textarea
        className="form-control"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
      />

      <div>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
        >
          😊 Add Emoji
        </button>
        {showEmojiPicker && (
          <div className="mt-2">
            <EmojiPicker onEmojiClick={handleEmojiClick} />
          </div>
        )}
      </div>

      {imagePreview && (
        <img
          src={imagePreview}
          alt="Preview"
          height="auto"
          className="rounded image-edit-box"
        />
      )}

      <input type="file" accept="image/*" onChange={onImageChange} />

      <div className="d-flex gap-2 justify-content-end">
        <button className="btn btn-sm btn-primary" onClick={onUpdate}>
          {updateLabel}
        </button>
        <button className="btn btn-sm btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
