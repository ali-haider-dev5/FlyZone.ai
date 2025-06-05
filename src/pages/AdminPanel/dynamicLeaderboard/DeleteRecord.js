import { useState } from "react";
import Modal from '../../../components/Modal';
import { ToastContainer, toast } from "react-toastify";

const DeleteFishScore = ({ show, onClose, data, refreshData }) => {
  const [isLoading, setIsLoading] = useState(false);

  // Handle delete action
  const handleDelete = async () => {
    setIsLoading(true); // Start loading
    try {
    
    } catch (error) {
      console.error("Error deleting record:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle modal close
  const handleClose = () => {
    refreshData();
    onClose();
  };

  if (!show) return null;

  return (
    <Modal centered show>
      <div className="py-5">
        <button className="modal-close" onClick={handleClose}>
          &times;
        </button>
        <h5>Are you sure you want to delete this record?</h5>
        <p>This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={handleClose} disabled={isLoading}>
            Cancel
          </button>
          <button className="btn btn-danger btn-lg" onClick={handleDelete} disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="spinner-border spinner-border-sm me-2" role="status"></div>
                Deleting...
              </>
            ) : (
              "Delete"
            )}
          </button>
        </div>
      </div>

      <ToastContainer />
    </Modal>
  );
};

export default DeleteFishScore;
