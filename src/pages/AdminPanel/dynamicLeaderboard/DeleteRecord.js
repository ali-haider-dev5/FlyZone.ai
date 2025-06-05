import { useState } from "react";
import Modal from "../../../components/Modal";
import { ToastContainer, toast } from "react-toastify";
import { useDeleteScoringMutation } from "../../../features/scoring/api";

const DeleteFishScore = ({ show, onClose, scoreId, id ,  refreshData }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [deleteScoring] = useDeleteScoringMutation();

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await deleteScoring({ id , scoreId });
      if (response?.data?.success) {
        toast.success("Record deleted successfully");
        refreshData();
        onClose();
      } else {
        toast.error("Failed to delete record.");
      }
    } catch (error) {
      console.error("Error deleting record:", error);
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  if (!show) return null;

  return (
    <Modal centered show>
      <div className="py-5">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h5>Are you sure you want to delete this record?</h5>
        <p>This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose} disabled={isLoading}>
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
