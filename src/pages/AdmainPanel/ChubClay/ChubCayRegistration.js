import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import EditIcon from "../../../assets/images/editIcon.png";
import RemoveIcon from "../../../assets/images/remove-icon.png";
import Table from "../../../components/admin/table";
import DeleteModal from "./DeleteTeam";
import { useGetTournamentMutation } from "../../../features/tournaments/api";
import AddModal from "./AddModel";

import "../../../assets/css/dashboard.css";
import "react-toastify/dist/ReactToastify.css";
import EditModal from "./EditModel";

const ChubCayRegistration = () => {
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedData, setSelectedData] = useState(null);




  const [showRecords, setShowRecords] = useState([]);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [GetTournament] = useGetTournamentMutation();

  const handleCreateRegister = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };
  const handleEditClick = (record) => {
    setSelectedData(record); 
    setShowEditModal(true); 
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
  };
  const getTournamentRecord = async () => {
    try {
      const response = await GetTournament();
      if (response?.data) {
        setShowRecords(response?.data);
      }
    } catch (err) {
      toast.error("Something went wrong.");
    }
  };

  useEffect(() => {
    getTournamentRecord();
  }, []);

  const showDeleteModalHandler = (id) => {
    // setDeletingRecordId(id);
    // setShowConfirmDeleteModal(true);
  };


  const columns = [
    "No", "Team Name", "Email", "Captain Name", "Boat Name", "Angler Name", "No. Team Members", "Edit", "Delete"
  ];

  const renderRow = (record, index) => (
    <tr key={index}>
      <th scope="row">{index + 1}</th>
      <td>{record.team_name || "N/A"}</td>
      <td>{record.email || "N/A"}</td>
      <td>{record.captain_name || "N/A"}</td>
      <td>{record.boat_name || "N/A"}</td>
      <td>{record.angler_name || "N/A"}</td>
      <td>{record.number_of_team_members || "N/A"}</td>
      <td className="image-pointer">
        <img onClick={() => handleEditClick(record)} src={EditIcon} alt="Edit" width={20} height={20} />
      </td>
      <td className="image-pointer">
        <img onClick={() => showDeleteModalHandler(record.id)} src={RemoveIcon} alt="Delete" width={25} height={25} />
      </td>
    </tr>
  );
  return (
    <>
      <ToastContainer />
      <div className="d-flex justify-content-end ">
        <button onClick={() => handleCreateRegister()} className="add-btn">Add +</button>
      </div>

      <div className="mt-4">
        <Table columns={columns} data={showRecords} renderRow={renderRow} />
      </div>
      {showModal && (
        <AddModal show={showModal} onClose={handleCloseModal} />
      )}
      {showEditModal && <EditModal show={showEditModal} onClose={handleCloseEditModal} data={selectedData} />}
      {/* <DeleteModal
        show={showConfirmDeleteModal}
        onClose={() => setShowConfirmDeleteModal(false)}
      /> */}
    </>
  );
};

export default ChubCayRegistration;
