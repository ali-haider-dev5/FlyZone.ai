import { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import Modal from "../../../components/Modal";
import { useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { IoTrashOutline } from "react-icons/io5";
import Button from "../../../components/Button";
import TournamentsWrapper from "./style";
import {
  useGetAllScoringRulesMutation,
  useDeleteScoringRuleMutation,
} from "../../../features/scoreRule/api";
import { Loader } from "../../../components/Loader";

const ScoringPage = () => {
  const navigate = useNavigate();

  const [deleteItemId, setDeleteItemId] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [scores, setScores] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  const [getScoringRules] = useGetAllScoringRulesMutation();
  const [deleteScore, { isLoading: isDeleting }] =
    useDeleteScoringRuleMutation();

  // Fetch scoring rules
  const fetchScoringRules = async () => {
    setIsFetching(true);
    try {
      const response = await getScoringRules().unwrap();

      if (response.success === false && response.error?.code === 404) {
        setScores([]);
      } else {
        setScores(response.scores || []);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setScores([]);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchScoringRules();
  }, []);

  const handleDeleteConfirmation = async () => {
    try {
      await deleteScore(deleteItemId).unwrap();
      toast.success("Scoring rule deleted successfully!");
      fetchScoringRules();
    } catch (error) {
      console.log(error);
    } finally {
      setShowDeleteModal(false);
    }
  };

  console.log(scores);

  const ScoringCard = ({ id, ruleName, scoringType }) => (
    <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
      <div className="tournament-box d-flex flex-column h-100">
        <h4>{ruleName}</h4>
        <p className="text-muted">{scoringType}</p>

        <div className="d-flex gap-3 mt-auto pt-2">
          <Button
            text="View Details"
            onClick={() => navigate(`/admin-dashboard/scoring/details/${id}`)}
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
              if (e.key === "Enter" || e.key === " ") {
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
      <TournamentsWrapper>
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
            onClick={() => navigate(`/admin-dashboard/scoring/add-score`)}
            text="Add Scoring Rule"
            disabled={isDeleting}
            showLoader={isDeleting}
          />
        </div>

        {isFetching ? (
          <Loader />
        ) : (
          <div className="row">
            {scores?.length > 0 ? (
              scores?.map((item) => (
                <ScoringCard
                  key={item._id}
                  id={item._id}
                  ruleName={item.ruleName}
                  scoringType={item.scoringType}
                />
              ))
            ) : (
              <div className="col-12">
                <p className="text-center">No scoring categories available.</p>
              </div>
            )}
          </div>
        )}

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
                text={isDeleting ? "Deleting..." : "Yes, Delete"}
                onClick={handleDeleteConfirmation}
                disabled={isDeleting}
                showLoader={isDeleting}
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
