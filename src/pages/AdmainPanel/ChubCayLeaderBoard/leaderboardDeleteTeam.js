import React from "react";
import {ToastContainer ,  toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import axios from "axios";

const DeleteTeamModal = ({ show, onClose, data, refreshData }) => {

  // Handle delete action
  const handleDelete = async () => {
    const token = await localStorage.getItem("authToken");
    try {
      const response = await axios.delete(
        `https://flyzone.ai/flyzone_laravel/api/fish-weights/${data}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response?.success) {
        toast.success(response?.messages?.[0] || "Record deleted successfully!");
        await refreshData(); 
        handleClose(); 
        
      } 
    } catch (error) {
      console.error("Error deleting record:", error);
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
          <button className="modal-close" onClick={handleClose}>
            &times;
          </button>
          <h5>Are you sure you want to delete this record?</h5>
          <p>This action cannot be undone.</p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={handleClose} >
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleDelete} >
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default DeleteTeamModal;
