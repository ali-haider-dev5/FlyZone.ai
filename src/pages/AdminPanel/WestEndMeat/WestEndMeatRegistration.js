import React, { useState, useEffect } from "react";
import Table from "../../../components/admin/table";
import DeleteModal from "./DeleteTeam";
import { useGetTournamentEventIdMutation } from "../../../features/registerMeatFish/api";
import { ToastContainer, toast } from "react-toastify";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import "../../../assets/css/dashboard.css";
import "react-toastify/dist/ReactToastify.css";

const WestEndMeatRegistration = () => {
  const [deletingRecordId, setDeletingRecordId] = useState(null);
  const [showRecords, setShowRecords] = useState([]);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [GetTournament, { isLoading: isFetching }] = useGetTournamentEventIdMutation();


  // Fetch tournament records
  const getTournamentRecord = async () => {
    try {
      const [response1, response2] = await Promise.all([
        GetTournament(2),
        GetTournament(3),
      ]);

      const tournaments1 = response1?.data?.data?.tournaments || [];
      const tournaments2 = response2?.data?.data?.tournaments || [];

      const combinedTournaments = [...tournaments1, ...tournaments2];

      setShowRecords(combinedTournaments);
    } catch (err) {
      console.log(err);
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
    "No", "Boat Name", "Captain Name", "Email", "Event Name", "Phone", "City", "State", "Address", "Action"
  ];

  const renderRow = (record, index) => (
    <tr key={index}>
      <th scope="row">{index + 1}</th>
      <td>{record.user.boat_name || "N/A"}</td>
      <td>{record.user.name || "N/A"}</td>
      <td>{record.user.email || "N/A"}</td>
      <td>{record.event_detail.title || "N/A"}</td>
      <td>{record.user.phone || "N/A"}</td>
      <td>{record.user.city || "N/A"}</td>
      <td>{record.user.state || "N/A"}</td>
      <td>{record.user.address || "N/A"}</td>
      <td className="image-pointer">
        <div className="d-flex gap-3">
          <FaRegEdit className="fs-3 text-success" />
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
