import React, { useState, useEffect } from "react";
import Table from "../../../components/admin/table";
import DeleteModal from "./DeleteTeam";
import { useGetTournamentMutation } from "../../../features/tournaments/api";
import { ToastContainer, toast } from "react-toastify";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import "../../../assets/css/dashboard.css";
import "react-toastify/dist/ReactToastify.css";

const WestEndMeatRegistration = () => {
  const [deletingRecordId, setDeletingRecordId] = useState(null);
  const [showRecords, setShowRecords] = useState([]);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [GetTournament, { isLoading: isFetching }] = useGetTournamentMutation();


  // Fetch tournament records
  const getTournamentRecord = async () => {
    try {
      const response = await GetTournament();
      if (response?.data) {
        const filteredData = response.data.filter(
          (tournament) =>
            tournament.tournament_category === "Chub Cay Classic" ||
            tournament.tournament_category === "Chub Cay Open" ||
            tournament.tournament_category === "Chub Cay Invitational"
        );
        setShowRecords(filteredData);
      }
    } catch (err) {
      toast.error("Something went wrong while fetching data.");
    }
  };

  useEffect(() => {
    getTournamentRecord();
  }, []);

  const showDeleteModalHandler = (id) => {
    setDeletingRecordId(id);
    setShowConfirmDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowConfirmDeleteModal(false);
    setDeletingRecordId(null);
  };

  const columns = [
    "No", "Email", "Boat Name", "Event Name", "Payment","Action"
  ];

  const renderRow = (record, index) => (
    <tr key={index}>
      <th scope="row">{index + 1}</th>
      <td>{record.email || "N/A"}</td>
      <td>{record.boat_name || "N/A"}</td>
      <td>{record.event_name || "N/A"}</td>
      <td>{record.payment || "N/A"}</td>
      <td className="image-pointer">
        <div className="d-flex gap-3">
        <FaRegEdit  className="fs-3 text-success" />
        <RiDeleteBin6Line onClick={() => showDeleteModalHandler(record.id)} className="fs-3 text-danger" />
        </div>
      </td>
    </tr>
  );

  return (
    <>
      <ToastContainer />
      <div className="mt-4">
        <Table columns={columns} data={showRecords} renderRow={renderRow} loading={isFetching} />
      </div>
      <DeleteModal show={showConfirmDeleteModal} onClose={handleCloseDeleteModal} data={deletingRecordId} refreshData={getTournamentRecord}
      />
    </>
  );
};

export default WestEndMeatRegistration;
