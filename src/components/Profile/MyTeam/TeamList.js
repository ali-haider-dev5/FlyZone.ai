import React, { useState, useMemo, useEffect } from "react";
import Table from "../../Table";
import { MyTeamWrapper } from "./style";
import Select from "../../../components/Select";
import { useGetOneUserMutation } from "../../../features/user/api";
import { useSelector } from "react-redux";
import { setUser } from "../../../features/user/userSlice";
import { useTeam } from "./TeamContext";
const OPTIONS = [
  { value: "captain", label: "Captain" },
  { value: "member", label: "Team Member" },
];

function TeamList({ onSelectTeam }) {
  const userId = useSelector((state) => state?.user?.user?.id);
  const token = useSelector((state) => state?.user?.token);
  const { selectTeam } = useTeam();

  const [selectedOption, setSelectedOption] = useState({
    value: "captain",
    label: "Captain",
  });
  const [userProfile, setUserProfile] = useState(null);

  const [GetUserProfile] = useGetOneUserMutation();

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
              onSelectTeam(row.original.id)
              selectTeam(row.original)
            }
            }

          >
            {row.original.team}
          </button>
        ),
      },
      { Header: "Tournament", accessor: "tournament" },
    ],
    [onSelectTeam]
  );

  const availableTeams = useMemo(() => {
    if (!userProfile) return [];
    const selectedEvents =
      selectedOption.value === "captain"
        ? userProfile.registeredEventsAsCaptain
        : userProfile.registeredEventsAsTeamMember;

    if (!selectedEvents || selectedEvents.length === 0) return [];

    return selectedEvents.map((event, index) => ({
      ...event,
      id: event.eventId,
      sr: index + 1,
      team: event.eventName,
      tournament: event.startDate,
      image: event.imageUrl,
    }));




    
  }, [userProfile, selectedOption]);

  const teamsToShow = availableTeams;
  const optionsDataEvents = OPTIONS.map((x) => ({
    value: x.value,
    label: x.label,
    id: x.id,
  }));
  const handleDropdownChange = (selected) => {
    setSelectedOption(selected);
  };

  const fetchData = async () => {
    try {
      const profileRes = await GetUserProfile({ token, id: userId });
      if (profileRes?.data?.user) {
        setUserProfile(profileRes.data.user);
     
      }
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, [userId]);

  return (
    <MyTeamWrapper>
      <div className="team-headings team-main d-flex flex-row align-items-center justify-content-between">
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
          <Table
            columns={columns}
            data={teamsToShow}
            heightClassName="custom-table-responsive"
            disableContainer={true}
            tableType="TeamMembers"
          />
          {/* {teamsToShow.length > 0 ? (
          
          {teamsToShow.length > 0 ? (
            <Table
              columns={columns}
              data={teamsToShow}
              heightClassName="custom-table-responsive"
             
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
          )} */}
        </div>
      </div>
    </MyTeamWrapper>
  );
}

export default TeamList;
