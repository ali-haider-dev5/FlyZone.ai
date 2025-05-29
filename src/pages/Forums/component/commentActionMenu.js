import React, { useState } from "react";

export default function CommentActionMenu({
  isOpen,
  menuRef,
  onEdit,
  onDelete,
  onReport,
}) {
  const [showConfirm, setShowConfirm] = useState(false);

  if (!isOpen) return null;

  return (
    <ul
      className="popup-menu"
      ref={menuRef}
      style={{
        position: "absolute",
        top: "100%",
        right: 0,
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        borderRadius: "8px",
        listStyle: "none",
        padding: "0.5rem 0",
        margin: "0",
        zIndex: 999,
        minWidth: "150px",
        cursor:'pointer'
      }}
    >
      {!showConfirm ? (
        <>
          <li style={{ padding: "8px 16px", cursor: "pointer" }} onClick={onReport}>
            Report
          </li>
          <li style={{ padding: "8px 16px", cursor: "pointer" }} onClick={onEdit}>
            Edit
          </li>
          <li
            style={{ padding: "8px 16px", cursor: "pointer", color: "red" }}
            onClick={() => setShowConfirm(true)}
          >
            Delete
          </li>
        </>
      ) : (
        <div style={{ padding: "8px 16px", fontSize: "0.875rem" }}>
          <p style={{ marginBottom: "8px" }}>Are you sure to delete this?</p>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => {
                onDelete();
                setShowConfirm(false);
              }}
              style={{
                padding: "4px 8px",
                backgroundColor: "red",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Yes
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              style={{
                padding: "4px 8px",
                backgroundColor: "#ccc",
                color: "#000",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </ul>
  );
}
