import React, { useState, useMemo, useEffect } from "react";
import Table from "../../Table";
import { MyTeamWrapper } from "./style";
import Select from "../../../components/Select";
import { useGetOneUserMutation } from "../../../features/user/api";
import {
  useGetRegisterationsForTournamentMutation,
  useGetRegisterationsByTeamMembersForTournamentMutation,
} from "../../../features/Registration/api";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";

import { useSelector } from "react-redux";
import { useTeam } from "./TeamContext";

const OPTIONS = [
  { value: "captain", label: "Captain" },
  { value: "member", label: "Member" },
];

function TeamList({ onSelectTeam }) {
  const userId = useSelector((state) => state?.user?.user?.id);
  const token = useSelector((state) => state?.user?.token);
  const { selectTeam } = useTeam();

  const [GetRegistrations] = useGetRegisterationsForTournamentMutation();
  const [GetTeamMemberRegistrations] =
    useGetRegisterationsByTeamMembersForTournamentMutation();
  const [registrations, setRegistrations] = useState([]);

  const [selectedOption, setSelectedOption] = useState({
    value: "captain",
    label: "Captain",
  });
  const [userProfile, setUserProfile] = useState(null);
  const [GetUserProfile] = useGetOneUserMutation();
  const [isLoading, setIsLoading] = useState(false);

  const columns = useMemo(
    () => [
      { Header: "Sr.", accessor: "sr" },
      {
        Header: "Team",
        accessor: "team",
        Cell: ({ row }) => (
          <button
            className="team-link"
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
            onClick={() => {
              onSelectTeam(row.original);
              selectTeam({
                ...row.original,
                role: selectedOption.value,
                imageURL: row.original.imageURL,
                tournamentImageURL: row.original.tournamentImageURL,
                teamMembersList: row.original.teamMembers,
              });
            }}
          >
            {row.original.team}
          </button>
        ),
      },
      { Header: "Tournament", accessor: "tournament" },
    ],
    [onSelectTeam, selectedOption, selectTeam]
  );

  const availableTeams = useMemo(() => {
    if (!registrations || registrations.length === 0) return [];

    return registrations.map((item, index) => ({
      sr: index + 1,
      id: item.eventId?._id || item.eventId,
      team: item.userId?.boatName || userProfile?.boatName,
      tournament: item.eventId?.name || item.eventName,
      image: item.userId?.imageUrl || item.imageUrl,
      imageURL: item.eventId?.imageURL,
      tournamentImageURL: item.eventId?.tournamentImageURL,
      teamMembers: item.teamMembers,
    }));
  }, [registrations, userProfile]);

  const teamsToShow = availableTeams;
  const optionsDataEvents = OPTIONS.map((x) => ({
    value: x.value,
    label: x.label,
    id: x.id,
  }));

  const handleDropdownChange = (selected) => {
    setSelectedOption(selected);
    setRegistrations([]);
  };

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const profileRes = await GetUserProfile({ token, id: userId });
      if (profileRes?.data?.user) {
        setUserProfile(profileRes.data.user);
      }

      if (selectedOption.value === "captain") {
        const regRes = await GetRegistrations(userId);
        if (regRes?.data?.registrations) {
          setRegistrations(regRes.data.registrations);
        }
      } else if (selectedOption.value === "member") {
        const teamRegRes = await GetTeamMemberRegistrations(userId);
        if (teamRegRes?.data?.registrations) {
          setRegistrations(teamRegRes.data.registrations);
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (userId) {
      fetchData();
    }
  }, [userId, selectedOption]);

  return (
    <MyTeamWrapper>
      <div className=" team-headings team-main d-flex flex-row align-items-center justify-content-between">
        <div>
          <div className="team-title">My Teams</div>
          <div className="team-content">
            Here you can see your teams in which you are a captain or a team
            member.
          </div>
        </div>
        <Select
          options={optionsDataEvents}
          value={selectedOption}
          onChange={handleDropdownChange}
          placeholder="Select Options"
        />
      </div>

      <div className="teams-card d-flex flex-column justify-content-center">
        <div className="teams-card-content">
          {isLoading ? (
            <div className="d-flex justify-content-center align-items-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : teamsToShow.length > 0 ? (
            <Table
              columns={columns}
              data={teamsToShow}
              heightClassName="custom-table-responsive"
              disableContainer={true}
              tableType="TeamMembers"
            />
          ) : (
            <div className="team-empty m-auto d-flex flex-column align-items-center justify-content-center">
              <div className="team-img w-100">
                <img src={MyTeamImage} alt="No teams" className="w-100" />
              </div>
              <div className="team-card-text">
                There is no team to show you. First register to a specific
                tournament.
              </div>
              <div className="see-tournaments">
                <button>See Tournaments</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MyTeamWrapper>
  );
}

export default TeamList;
