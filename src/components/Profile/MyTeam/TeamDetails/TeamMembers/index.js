import React, { useState, useEffect } from "react";
import { TeamMembersWrapper, MemberTextWrapper } from "./style";
import AddMember from "../../../../../assets/images/add-member.svg";
import { useTeam } from "../../TeamContext";
import Modal from "../../../../../components/Modal";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import {
  useGetAllUserMutation,
  useDeleteMemeberMutation,
} from "../../../../../features/user/api";
import Select from "../../../../../components/Select";
import Button from "../../../../../components/Button";
import Avatar from "react-avatar";
import { IoTrashOutline } from "react-icons/io5";
import {
  useAddTeamMemebersForTournamentMutation,
  useRemoveTeamMemebersForTournamentMutation,
} from "../../../../../features/Registration/api";

export default function TeamMembers() {
  const userId = useSelector((state) => state?.user?.user?.id);
  const token = useSelector((state) => state?.user?.token);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [users, setUsers] = useState([]);
  const [addTeamMembers] = useAddTeamMemebersForTournamentMutation();
  const [removeTeamMembers] = useRemoveTeamMemebersForTournamentMutation();
  const [getAllUsers] = useGetAllUserMutation();
  const [deleteMember] = useDeleteMemeberMutation();
  const openModal = () => setIsModalVisible(true);
  const closeModal = () => setIsModalVisible(false);
  const { selectedTeamData, removeMemberFromTeam, addMembersToTeam } =
    useTeam();

  console.log("selected team data", selectedTeamData);
  const inviteLink = selectedTeamData?.id
    ? `${window.location.origin}/join-team?event=${selectedTeamData.id}&captainId=${userId}`
    : "";
  const userOptions = users.map((user) => ({
    value: user.id,
    label: `${user.firstName} ${user.lastName}`,
  }));

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers({ token });
      if (response?.data?.success) {
        const teamMemberIds =
          selectedTeamData?.teamMembersList?.map((m) => m.id) || [];
        const usersToShow = response.data.users.filter(
          (user) =>
            user.id !== selectedTeamData?.scoringDetails?.userId &&
            !teamMemberIds.includes(user.id)
        );
        setUsers(usersToShow);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleAddMembers = async () => {
    const memberIds = selectedOptions.map((opt) => opt.value);
    if (memberIds.length === 0) {
      toast.warn("Please select at least one team member before adding!");
      return;
    }

    try {
      const response = await addTeamMembers({
        eventId: selectedTeamData.id,
        memberIds: memberIds,
      }).unwrap();

      if (response?.success) {
        toast.success(response.message);
        addMembersToTeam(response.registration.teamMembers);
        setSelectedOptions([]);
        closeModal();
      } else {
        toast.error("Failed to add members.");
      }
    } catch (error) {
      console.error("Add member error:", error);
      toast.error("Something went wrong while adding members.");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);

    setCopied(true);
    toast.success("Invite link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async (id) => {
    try {
      const response = await removeTeamMembers({
        eventId: selectedTeamData.id,
        teamMemberId: id,
      }).unwrap();

      if (response?.success) {
        toast.success(response.message);
        removeMemberFromTeam(id);
      } else {
        toast.error("Failed to delete member.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting member!");
    }
  };
  useEffect(() => {
    if (userId && selectedTeamData) {
      fetchUsers();
    }
  }, [userId, selectedTeamData]);

  return (
    <TeamMembersWrapper>
      <div className="container-fluid">
        <div className="row">
          {selectedTeamData?.role === "captain" && (
            <div className="col-md-6 col-lg-3 add-member-main">
              <div className="add-member-block d-flex flex-column justify-content-center align-items-center">
                <div className="member-block-img d-flex flex-column align-items-center justify-content-center">
                  <img src={AddMember} alt="Add Member" />
                </div>
                <div className="member-text cursor-pointer" onClick={openModal}>
                  Add New Member Here
                </div>
              </div>
            </div>
          )}

          <Modal
            show={isModalVisible}
            onHide={closeModal}
            centered
            size="md"
            handleClose={closeModal}
          >
            <div>
              <h5>Add Members</h5>
              <div className="d-flex justify-content-end gap-3 mb-3">
                <Button
                  onClick={handleCopy}
                  text={copied ? "Copied!" : "Invite Link: Copy"}
                  variant={copied ? "success" : "primary"}
                />
              </div>
              <Select
                isMulti
                options={userOptions}
                value={selectedOptions}
                onChange={setSelectedOptions}
                placeholder="Choose members..."
              />
              <div className="d-flex justify-content-center mt-3 gap-3">
                <Button text="Add to Team" onClick={handleAddMembers} />
              </div>
            </div>
          </Modal>

          {selectedTeamData?.teamMembersList?.length > 0 ? (
            selectedTeamData.teamMembersList.map((member) => (
              <div key={member.id} className="col-md-6 col-lg-3">
                <div className="member-block">
                  <div className="member-img d-flex flex-column align-items-center justify-content-center">
                    <Avatar
                      size="300"
                      name={`${member?.firstName} ${member?.lastName}`}
                      src={member?.imageUrl}
                      round={false}
                      className="member-img"
                    />
                  </div>
                  {selectedTeamData?.role === "captain" && (
                    <div
                      className="delete-icon position-absolute cursor-pointer"
                      onClick={() => handleDelete(member._id)}
                    >
                      <IoTrashOutline />
                    </div>
                  )}
                  <MemberTextWrapper>
                    {member.firstName} {member.lastName}
                    <div className="member-email">{member.email}</div>
                    <div className="member-role">(Member)</div>
                  </MemberTextWrapper>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center mt-4">
              <p>No members added yet.</p>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </TeamMembersWrapper>
  );
}
