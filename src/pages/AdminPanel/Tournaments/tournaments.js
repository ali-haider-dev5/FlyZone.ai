import React, { useEffect, useState, useCallback } from "react";
import { AddEventWrapper } from "./AddEvent/style";
import { useForm } from "react-hook-form";
import { IoTrashOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import {
  useGetAllTournamentForAdminMutation,
  useCreateTournamentForAdminMutation,
  useDeleteTournamentForAdminMutation,
} from "../../../features/tournaments/api";
import { FileUpload } from "../../../components/FileUpload/index";
import Modal from "../../../components/Modal";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import TournamentPic from "../../../assets/images/tournament-pic.svg";
import TournamentsWrapper from "./style";

const Tournaments = () => {
  const [getTournamentAPI] = useGetAllTournamentForAdminMutation();
  const [createTournament, { isLoading: isCreating }] =
    useCreateTournamentForAdminMutation();
  const [deleteTournamentAPI] = useDeleteTournamentForAdminMutation();
  const [showTournament, setShowTournament] = useState([]);
  const [deleteTournament, setDeleteTournament] = useState(false);
  const [deleteTournamentId, setDeleteTournamentId] = useState("");
  const [addTournament, setAddTournament] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const TournamentCard = ({ image, name, description, navigateTo, id }) => (
    <div className="col-lg-4 col-md-6 d-flex">
      <span className="position-relative tournament-box">
        <div
          className="delete-icon position-absolute"
          onClick={() => {
            setDeleteTournament(true);
            setDeleteTournamentId(id);
          }}
        >
          <IoTrashOutline />
        </div>
        <div>
          <img src={image} alt="tournament" />
          <h2>{name}</h2>
          <p>{description}</p>
          <Button text="View Tournament" onClick={() => navigate(navigateTo)} />
        </div>
      </span>
    </div>
  );

  const handleImageUpload = (url) => {
    setImageUrl(url);
  };

  const onSubmit = async (data) => {
    try {
      console.log(uploadedImageUrl);
      const updatedData = {
        ...data,
        imageURL: imageUrl,
      };
      const response = await createTournament(updatedData);
      if (response?.data) {
        toast.success("Tournament Added Successfully");
        reset();
        setUploadedImageUrl(null);
        setAddTournament(false);
        fetchTournaments();
      } else {
        toast.error("Failed to add tournament");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An error occurred while submitting the form.");
    }
  };

  const fetchTournaments = async () => {
    try {
      const response = await getTournamentAPI();
      if (response?.data?.tournaments) {
        setShowTournament(response.data.tournaments);
      } else {
        toast.error("Failed to fetch tournaments.");
      }
    } catch (err) {
      toast.error("Something went wrong while fetching tournaments.");
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  const handleDeleteTournament = async () => {
    try {
      const response = await deleteTournamentAPI(deleteTournamentId);
      if (response?.data) {
        toast.success("Tournament deleted successfully.");
        setDeleteTournament(false);
        setDeleteTournamentId("");
        fetchTournaments();
      } else {
        toast.error("Failed to delete tournament.");
      }
    } catch (err) {
      toast.error("Something went wrong while deleting the tournament.");
    }
  };

  const Loader = () => (
    <div className="loader-container">
      <span className="loader"></span>
    </div>
  );

  return (
    <>
      <ToastContainer />
      <TournamentsWrapper>
        <div className="d-flex justify-content-between mb-2">
          <h3>Tournaments</h3>
          <Button
            startIcon={<FiPlus />}
            onClick={() => setAddTournament(true)}
            text="Add Tournaments"
          />
        </div>
        <span className="caption">See tournaments performance from here.</span>

        <div className="row">
          {showTournament.length === 0 ? (
            <p>
              <Loader />
            </p>
          ) : (
            showTournament.map((tournament) => (
              <TournamentCard
                key={tournament?.id}
                image={tournament?.imageURL}
                name={tournament.name}
                id={tournament?.id}
                description={tournament.description}
                navigateTo={`/admin-dashboard/tournaments/tournaments-details/${tournament.id}`}
              />
            ))
          )}
        </div>
      </TournamentsWrapper>

      <Modal
        show={deleteTournament}
        centered
        size="150px"
        header
        headerTitle="Delete Tournament"
      >
        <h6 className="text-center">
          Are you sure you want to delete this tournament?
        </h6>
        <div className="d-flex justify-content-end gap-4 mt-4">
          <Button
            className="outlined"
            text="Yes"
            width="100%"
            onClick={handleDeleteTournament}
          />
          <Button
            text="Cancel"
            width="100%"
            onClick={() => setDeleteTournament(false)}
          />
        </div>
      </Modal>

      <Modal show={addTournament} header headerTitle="Add Tournament">
        <div className="Add-tournament-modal">
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Title"
              placeholder="Add Title"
              marginBottom="16px"
              {...register("name", {
                required: "Title is required",
              })}
            />
            {errors.name && (
              <span className="text-danger text-left">
                {errors.name.message}
              </span>
            )}

            <Input
              label="Add description"
              as="textarea"
              marginBottom="16px"
              placeholder="Add description"
              {...register("description", {
                required: "Description is required",
              })}
            />
            {errors.description && (
              <span className="text-danger text-left">
                {errors.description.message}
              </span>
            )}

            <AddEventWrapper>
              <FileUpload isMulti={false} onImageUploaded={handleImageUpload} />
            </AddEventWrapper>

            <div className="d-flex justify-content-end gap-4 my-3">
              <Button
                className="outlined"
                text="Cancel"
                width="150px"
                onClick={() => setAddTournament(false)}
              />
              <Button
                text="Add Tournament"
                type="submit"
                width="250px"
                loading={isCreating}
              />
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
};

export default Tournaments;
