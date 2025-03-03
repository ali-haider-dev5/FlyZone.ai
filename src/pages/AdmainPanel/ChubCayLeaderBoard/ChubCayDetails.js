import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import DeleteModal from "./leaderboardDeleteTeam";

import DashboardLayout from "../../../components/DashboardLayout";
import { useLocation } from "react-router-dom";
import AddChubCayRecordModal from "./AddChubRecord";
import Table from "../../../components/admin/table";
import EditIcon from "../../../assets/images/editIcon.png";
import RemoveIcon from "../../../assets/images/remove-icon.png";


const ChubCayDatails = ({ }) => {
  const [isChubModalOpen, setIsChubModalOpen] = useState(false);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [deletingRecordId, setDeletingRecordId] = useState(null);

  const [isEditMode, setIsEditMode] = useState(false);
  const location = useLocation();
  const row = location.state?.row;
  const [selectedRow, setSelectedRow] = useState(row);
  const [fishes, setFishes] = useState(row.fish_weights || []);

  const columns = [
    "No", "Fish Type", "Catch Up Time", "Day Number", "Hook Up Time", "Boat Name", "Edit", "Delete"
  ];
  const addChubCay = async () => {
    setIsChubModalOpen(true);
    setIsEditMode(false);
  };

  const handleSave = (updatedRecord) => {
    setFishes((prevFishes) => {
      const recordIndex = prevFishes.findIndex(fish => fish.id === updatedRecord.id);

      if (recordIndex !== -1) {
        const updatedFishes = [...prevFishes];
        updatedFishes[recordIndex] = updatedRecord;
        return updatedFishes;
      } else {
        return [...prevFishes, updatedRecord];
      }
    });

    // Close modal
    setIsChubModalOpen(false);
    setIsEditMode(false);
  };


  // Open edit modal
  const handleEditClick = (record) => {
    setIsChubModalOpen(true);
    setIsEditMode(true);
    setSelectedRow(record)
  };
  // Open delete confirmation modal
  const showDeleteModalHandler = (id) => {
    setDeletingRecordId(id);
    setShowConfirmDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowConfirmDeleteModal(false);
    setDeletingRecordId(null);
  };



  const renderRow = (record, index) => (
    <tr key={index}>
      <th scope="row">{index + 1}</th>
      <td>{record?.fish_type || "N/A"}</td>
      <td>{record?.catch_up_time || "N/A"}</td>
      <td>{record?.day_number || "N/A"}</td>
      <td>{record?.hook_up_time || "N/A"}</td>
      <td>{row?.boat_name || "N/A"}</td>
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
      <DashboardLayout>
        <div className="main-content content-section">
          <div className="header-row">
            <h1>{row?.captain_name} Fish Types </h1>
          </div>

          <div className="d-flex justify-content-end mt-4">
            <button onClick={() => addChubCay()} className="add-btn">Add Fish Type</button>
          </div>
          <div className="mt-4">
            <Table columns={columns} data={fishes} renderRow={renderRow} />
          </div>
        </div>

        <AddChubCayRecordModal
          show={isChubModalOpen}
          day={row?.day}
          boatName={row?.boat_name}
          captainName={row?.captain_name}
          selectedRow={selectedRow}
          isEditMode={isEditMode}
          onSave={handleSave}
          onClose={() => {
            setIsEditMode(false);
            setIsChubModalOpen(false);
          }}
        />

        {showConfirmDeleteModal && (
          <DeleteModal
            show={showConfirmDeleteModal}
            onClose={handleCloseDeleteModal}
            data={deletingRecordId}
          />
        )}
      </DashboardLayout >
    </>

  );
};

export default ChubCayDatails;
