import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Table from "../../../components/admin/table";
import Button from "../../../components/Button";
import DeleteModal from "../BurunuBoma/DeleteTeam";
import AddModal from "../BurunuBoma/AddModel";
import EditModal from "../BurunuBoma/EditModel";
import { useGetAllTournamentRegistrationMutation } from "../../../features/tournaments/api";
import { ToastContainer } from "react-toastify";
import { BiSolidEdit, BiSolidTrash } from "react-icons/bi";
import { tournamentData } from "../../../utils/dummyData";
import { BrunuBomaregisteredTeams } from "../../../utils/BrunuBomaDummyData";
import "../../../assets/css/dashboard.css";

const TableRegistration = ({ tournamentId, name }) => {
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  const [deletingRecordId, setDeletingRecordId] = useState(null);
  const [registeredTeam, setRegisteredTeam] = useState([]);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [GetAllRegisterTournament, { isLoading: isFetching }] =
    useGetAllTournamentRegistrationMutation();

  const isRegistrationsRoute = location.pathname === "/registrations";

  const getTournamentRecord = async () => {
    if (name === "wahoo") {
      setRegisteredTeam(
        tournamentData[0].filter((t) => t.tournament_category.includes("Wahoo"))
      );
    } else if (name === "chub-cay") {
      setRegisteredTeam(
        tournamentData[0].filter((t) =>
          t.tournament_category.includes("Chub Cay")
        )
      );
    } else if (name === "west-end-meat") {
      setRegisteredTeam(
        tournamentData[0].filter((t) =>
          t.tournament_category.includes("WestEndMeat")
        )
      );
    } else if (name === "burunu-boma") {
      setRegisteredTeam(BrunuBomaregisteredTeams);
    } else if (tournamentId) {
      try {
        const response = await GetAllRegisterTournament(tournamentId);
        if (response?.data) {
          console.log(response?.data?.registrations);
          setRegisteredTeam(response?.data.registrations);
        }
      } catch (err) {
        console.log(err);
        setRegisteredTeam([]);
      }
    } else {
      setRegisteredTeam([]);
    }
  };

  useEffect(() => {
    getTournamentRecord();
  }, [tournamentId, name]);

  const handleCreateRegister = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    getTournamentRecord();
  };

  const handleEditClick = (record) => {
    setSelectedData(record);
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    getTournamentRecord();
  };

  const showDeleteModalHandler = (id) => {
    setDeletingRecordId(id);
    setShowConfirmDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowConfirmDeleteModal(false);
    setDeletingRecordId(null);
    getTournamentRecord();
  };

  const columns = [
    "No",
    "Team Name",
    "Email",
    "Captain Name",
    "Boat Name",
    "Angler Name",
    ...(isRegistrationsRoute ? [] : ["Members", "Actions"]),
  ];

  const renderRow = (record, index) => {
    return (
      <tr key={index}>
        <th scope="row">{index + 1}</th>
        <td>{record.team_name || record?.user?.firstName || "N/A"}</td>
        <td>{record.captain?.email || record?.user?.email || "N/A"}</td>
        <td>{record.captain?.firstName || record?.user?.firstName || "N/A"}</td>
        <td>{record.boat_name || record?.boat?.name || "N/A"}</td>
        <td>{record.angler_name || "N/A"}</td>
        {!isRegistrationsRoute && (
          <>
            <td>{record.teamMembers?.length || "N/A"}</td>
            <td className="image-pointer">
              <div className="d-flex gap-2 disabled-svg">
                <BiSolidEdit
                  onClick={() => handleEditClick(record)}
                  className="fs-4 text-success disabled-svg"
                />
                <BiSolidTrash
                  onClick={() => showDeleteModalHandler(record.id)}
                  className="fs-4 text-danger disabled-svg"
                />
              </div>
            </td>
          </>
        )}
      </tr>
    );
  };

  return (
    <>
      <ToastContainer />
      <div className="d-flex justify-content-end"></div>

      <div className="my-4">
        <Table
          columns={columns}
          data={registeredTeam}
          renderRow={renderRow}
          loading={isFetching}
        />
      </div>
      <AddModal
        show={showModal}
        onClose={handleCloseModal}
        refreshData={getTournamentRecord}
        tournamentId={tournamentId}
        tournamentName={name}
      />
      <EditModal
        show={showEditModal}
        onClose={handleCloseEditModal}
        data={selectedData}
        refreshData={getTournamentRecord}
        tournamentId={tournamentId}
        tournamentName={name}
      />
      <DeleteModal
        show={showConfirmDeleteModal}
        onClose={handleCloseDeleteModal}
        data={deletingRecordId}
        refreshData={getTournamentRecord}
        tournamentId={tournamentId}
        tournamentName={name}
      />
    </>
  );
};

export default TableRegistration;
