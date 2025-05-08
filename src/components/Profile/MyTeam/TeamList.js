import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  ProfileSwitch,
  ProfileSwitchButton,
  Arrow,
  ProfileSwitchMenu,
  ProfileSwitchItem,
} from "./style";
import Table from "../../Table";
import MyTeamImage from "../../../assets/images/MyTeamBg.png";
import { MyTeamWrapper } from "./style";

const OPTIONS = [
  { key: "captain", label: "As a Captain" },
  { key: "member", label: "As a Team Member" },
];

function TeamList({ initialType, onSelectTeam }) {
  const [open, setOpen] = useState(false);
  const [profileType, setProfileType] = useState(initialType);
  const ref = useRef(null);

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
            onClick={() => onSelectTeam(row.original.id)}
          >
            {row.original.team}
          </button>
        ),
      },
      { Header: "Tournament", accessor: "tournament" },
    ],
    [onSelectTeam]
  );

  const availableTeams = useMemo(
    () => [
      { id: "3", sr: 1, team: "Pirates", tournament: "Summer Slam" },
      { id: "4", sr: 2, team: "Buccaneers", tournament: "Autumn Open" },
    ],
    []
  );

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const currentLabel = OPTIONS.find((o) => o.key === profileType)?.label;
  const teamsToShow = availableTeams;

  return (
    <MyTeamWrapper>
      <div className=" team-headings d-flex flex-row align-items-center justify-content-between">
        <div>
          <div className="team-title">My Teams</div>
          <div className="team-content">
            Here you can see your teams in which you are a captain or a team
            member.
          </div>
        </div>

        <ProfileSwitch ref={ref}>
          <ProfileSwitchButton onClick={() => setOpen((o) => !o)}>
            {currentLabel}
            <Arrow />
          </ProfileSwitchButton>
          {open && (
            <ProfileSwitchMenu>
              {OPTIONS.map((opt) => (
                <ProfileSwitchItem
                  key={opt.key}
                  onClick={() => {
                    setProfileType(opt.key);
                    setOpen(false);
                  }}
                >
                  {opt.label}
                </ProfileSwitchItem>
              ))}
            </ProfileSwitchMenu>
          )}
        </ProfileSwitch>
      </div>

      <div className="teams-card d-flex flex-column justify-content-center">
        <div className="teams-card-content">
          {teamsToShow.length > 0 ? (
            <Table
              columns={columns}
              data={teamsToShow}
              heightClassName="custom-table-responsive"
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
