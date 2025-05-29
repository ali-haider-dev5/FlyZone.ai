import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import Modal from "../../../components/Modal";
import { useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { IoTrashOutline } from "react-icons/io5";
import Button from "../../../components/Button";
import TournamentsWrapper from "./style"; // Consider renaming this styled-component if it's generic

const staticScoringData = [
  {
    id: "static-1",
    name: "Overall Tournament Points",
    description: "View and manage overall point standings for the main event.",
  },
  {
    id: "static-2",
    name: "Heaviest Fish Category",
    description: "Scoring rules and entries for the heaviest fish caught.",
  },
  {
    id: "static-3",
    name: "Release Points (Marlin)",
    description: "Points awarded for successfully releasing marlins.",
  },
  {
    id: "static-4",
    name: "Youth Angler Scores",
    description: "Track scores specifically for the youth angler division.",
  },
];

const ScoringPage = () => {
  const navigate = useNavigate();
  const [deleteItemId, setDeleteItemId] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDeleteConfirmation = async () => {
    toast.info(`Delete action for ID: ${deleteItemId}. (Static data - no API call)`);
    setShowDeleteModal(false);
  };

  const ScoringCard = ({ name, description, id, imageURL }) => (
    <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
      <div className="tournament-box"> {/* Assuming .tournament-box styles are suitable */}
        <h2>{name}</h2>
        <p>{description}</p>
        <div className="d-flex gap-3 mt-auto">
          <Button
            text="View Details"
            // onClick={() => navigate(`/admin-dashboard/scoring/details/${id}`)}
            className="btn-sm"
          />
          <div
            className="trash-icon"
            onClick={() => {
              setShowDeleteModal(true);
              setDeleteItemId(id);
            }}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setShowDeleteModal(true);
                setDeleteItemId(id);
              }
            }}
          >
            <IoTrashOutline />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <TournamentsWrapper> {/* Consider renaming TournamentsWrapper if its styles are generic */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <span className="d-flex gap-2 align-items-center">
            <IoMdArrowBack
              className="cursor-pointer"
              onClick={() => navigate(-1)}
              size={24}
            />
            <h3 className="mb-0">Scoring Categories</h3>
          </span>
          <Button
            startIcon={<FiPlus />}
            onClick={() =>
              navigate(
                `/admin-dashboard/scoring/add-score` // Changed path to 'add-rule'
              )
            }
            text="Add Scoring Rule"
          />
        </div>

        <div className="row">
          {staticScoringData.length > 0 ? (
            staticScoringData.map((item) => (
              <ScoringCard
                key={item.id}
                id={item.id}
                name={item.name}
                description={item.description}
                imageURL={item.imageURL}
              />
            ))
          ) : (
            <div className="col-12">
              <p className="text-center">No scoring categories available.</p>
            </div>
          )}
        </div>

        {showDeleteModal && (
          <Modal
            show={showDeleteModal}
            centered
            header
            headerTitle="Delete Scoring Category"
            onClose={() => setShowDeleteModal(false)}
          >
            <h6 className="text-center my-3">
              Are you sure you want to delete this scoring category?
            </h6>
            <div className="d-flex justify-content-end gap-3 mt-4">
              <Button
                className="outlined btn-sm"
                text="Yes, Delete"
                onClick={handleDeleteConfirmation}
              />
              <Button
                text="Cancel"
                className="btn-sm"
                onClick={() => setShowDeleteModal(false)}
              />
            </div>
          </Modal>
        )}
      </TournamentsWrapper>
    </>
  );
};

export default ScoringPage;