import React from "react";

export default function EditableCommentBox({
  value,
  onChange,
  onUpdate,
  onCancel,
  imagePreview,
  onImageChange,
  updateLabel = "Update",
}) {
  return (
    <div className="d-flex flex-column gap-2">
      <textarea
        className="form-control"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
      />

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
