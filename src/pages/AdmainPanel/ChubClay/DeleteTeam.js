import React from "react";
import { toast } from "react-toastify";
import { useDeleteTournamentMutation } from "../../../features/tournaments/api";

const DeleteTeamModal = ({ show, onClose, data, refreshData }) => {
  const [deleteTournament, { isLoading }] = useDeleteTournamentMutation();

  // Handle delete action
  const handleDelete = async () => {
    if (isLoading) return; // Prevent multiple clicks

    try {
      const response = await deleteTournament(data).unwrap(); // Ensure correct API handling

      if (response?.success) {
        toast.success(response?.messages?.[0] || "Record deleted successfully!");
        await refreshData(); // Refresh data after deletion
        handleClose(); // Close modal
      } else {
        toast.error(response?.messages?.[0] || "Failed to delete record.");
      }
    } catch (error) {
      console.error("Error deleting record:", error);
      toast.error("An error occurred while deleting the record.");
    }
  };

  // Handle modal close
  const handleClose = () => {
    onClose();
  };

  // Don't render modal if `show` is false
  if (!show) return null;

  return (
    <div className="custom-modal-backdrop">
      <div className="custom-modal-container">
        <div className="custom-modal-content">
          <button className="modal-close" onClick={handleClose} disabled={isLoading}>
            &times;
          </button>
          <h5>Are you sure you want to delete this record?</h5>
          <p>This action cannot be undone.</p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={handleClose} disabled={isLoading}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleDelete} disabled={isLoading}>
              {isLoading ? "Deleting..." : "Yes, Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteTeamModal;
