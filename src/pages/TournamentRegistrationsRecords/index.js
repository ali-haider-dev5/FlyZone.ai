import React, { useState, useEffect } from "react";
import axios from "axios";
import { useGetAllTournamentEventMutation } from "../../features/tournaments/api";
import { useGetAllRegisterTournamentMutation } from "../../features/Registration/api";
import { ToastContainer, toast } from "react-toastify";
import ReactPaginate from "react-paginate";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import Tick_Blue_Icon from "../../assets/images/tick-blue-icon.png";
import Line from "../../assets/images/line.png";
import Select from "../../components/Select";
import "../../assets/css/dashboard.css";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Table from "../../components/Table";
import { registerDummyData } from "../../utils/registerDummyData";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

const TournamentRegistrationsRecords = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [tournament, setTournament] = useState(null);
  const [showRecords, setShowRecords] = useState(null);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [AllTournamentEvents] = useGetAllTournamentEventMutation();
  const [EventId] = useGetAllRegisterTournamentMutation();
  const [optionsData, setOptionData] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);

  const [pageNumber, setPageNumber] = useState(0);
  const itemsPerPage = 10;

  const optionsDataEvents = optionsData.map((x) => ({
    value: x.slug,
    label: x.name,
    id: x.id,
  }));

  const handlePageClick = (selected) => {
    setPageNumber(selected.selected);
  };

  let dummyEventNames = [
    "Chub Cay Classic 2025",
    "Chub Cay Invitational 2025",
    "Chub Cay Open 2025",
  ];

  const getTournamentRecord = async (id, label) => {
    setLoading(true);
    try {
      if (dummyEventNames.some((name) => label.includes(name))) {
        const filteredDummyData = registerDummyData.filter(
          (item) => item.tournament_category === label
        );
        setShowRecords(filteredDummyData);
        setFilteredRecords(filteredDummyData);
      } else {
        // Normal event, fetch from API
        const response = await EventId(id);
        if (response?.data?.registeredTeams) {
          const captains = response.data.registeredTeams.map(
            (team) => team.captain
          );
          setShowRecords(captains);
          setFilteredRecords(captains);
        } else {
          setShowRecords([]);
          setFilteredRecords([]);
        }
      }
    } catch (err) {
      console.log(err);
      setShowRecords([]);
      setFilteredRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const AllTournamentEventsRecord = async () => {
    setLoading(true);
    try {
      const response = await AllTournamentEvents();
      if (response) {
        const blockedSlugs = [
          "blue-marlin-cove-championship",
          "blue-marlin-cove-wahoo-open",
          "west-end-meatfish-mania",
        ];

        // Filter out blocked events
        const upcomingEvents = response.data.tournaments.filter(
          (event) => !blockedSlugs.includes(event.slug)
        );

        // Sort by latest startDate (or use createdAt/updatedAt if available)
        const sortedEvents = [...upcomingEvents].sort(
          (a, b) => new Date(b.startDate) - new Date(a.startDate)
        );

        setOptionData(sortedEvents);

        if (sortedEvents.length > 0) {
          const latestEvent = sortedEvents[0];
          const firstEvent = {
            value: latestEvent.slug,
            label: latestEvent.name,
            id: latestEvent.id,
          };

          setSelectedOption(firstEvent);
          setTournament(firstEvent.value);

          // Pass both ID and Label
          await getTournamentRecord(firstEvent.id, firstEvent.label);
        }
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDropdownChange = (selected) => {
    setSelectedOption(selected);
    setTournament(selected.value);
    getTournamentRecord(selected.id, selected.label);
  };

  useEffect(() => {
    AllTournamentEventsRecord();
  }, []);

  useEffect(() => {
    setFilteredRecords(showRecords);
    setPageNumber(0);
  }, [showRecords, tournament]);

  const getTableHeaders = (label) => {
    if (dummyEventNames?.some((name) => label?.includes(name))) {
      return [
        { Header: "No", accessor: "index" },
        { Header: "Team Name", accessor: "team_name" },
        {
          Header: "Captain Name",
          accessor: "captain_name",
          Cell: ({ row }) => `${row.original.captain_name || ""}`,
        },
        {
          Header: "Boat Name",
          accessor: "boat_name",
          Cell: ({ value }) => value || "N/A",
        },
      ];
    }
    return [
      { Header: "No", accessor: "index" },
      { Header: "Team Name", accessor: "firstName" },
      {
        Header: "Captain Name",
        accessor: "captainName",
        Cell: ({ row }) =>
          `${row.original.firstName || ""} ${row.original.lastName || ""}`,
      },
      {
        Header: "Boat Name",
        accessor: "boatName",
        Cell: ({ value }) => value || "N/A",
      },
    ];
  };

  const RegisterTableHeader = getTableHeaders(selectedOption?.label);

  // const isChubCay = tournament.includes("Chub Cay");
  // const RegisterTableHeader = [
  //   { Header: "No", accessor: "index" },
  //   { Header: "Team Name", accessor: "firstName" },
  //   {
  //     Header: "Captain Name",
  //     accessor: "captainName",
  //     Cell: ({ row }) => `${row.original.firstName || ""} ${row.original.lastName || ""}`,
  //   },
  //   {
  //     Header: "Boat Name",
  //     accessor: "boatName",
  //     Cell: ({ value }) => value || "N/A",
  //   },
  // ...(!isChubCay
  //   ? [
  //     {
  //       Header: "Heaviest 10",
  //       accessor: "heaviest_10",
  //       Cell: ({ value }) =>
  //         value ? <img src={Tick_Blue_Icon} alt="✔" /> : <>--</>,
  //     },
  //     {
  //       Header: "Daily Heaviest Fish",
  //       accessor: "daily_heaviest_fish",
  //       Cell: ({ value }) =>
  //         value ? <img src={Tick_Blue_Icon} alt="✔" /> : <>--</>,
  //     },
  //     {
  //       Header: "Daily Aggregate",
  //       accessor: "daily_aggregate",
  //       Cell: ({ value }) =>
  //         value ? <img src={Tick_Blue_Icon} alt="✔" /> : <>--</>,
  //     },
  //     {
  //       Header: "Overall Heaviest Fish",
  //       accessor: "overall_heavy_fish",
  //       Cell: ({ value }) =>
  //         value ? <img src={Tick_Blue_Icon} alt="✔" /> : <>--</>,
  //     },
  //   ]
  //   : []),
  // ];

  const startIndex = pageNumber * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredRecords
    ?.slice(startIndex, endIndex)
    ?.map((item, index) => ({
      ...item,
      index: startIndex + index + 1,
    }));

  return (
    <>
      <Helmet>
        <title> Team Registrations for Events & Tournaments | FlyZone</title>
        <meta
          name="description"
          content=" Register your team for upcoming events with FlyZone. View registered teams, manage entries, and stay updated on tournament schedules, formats, rules, and details."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/managed-it" />
        <meta property="og:type" content="website" />
      </Helmet>
      <ToastContainer />
      <div className="w-100">
        <div className="header layout-space gallery-section">
          <div className="fw-bold text-center">
            <h1>{t("registeredTeams")}</h1>
            <div className="d-flex justify-content-center">
              <img className="img-line m-0" src={Line} alt="line" />
            </div>
          </div>
        </div>
        <div className="container d-flex justify-content-end align-items-center px-4">
          <div className="select-width">
            <Select
              options={optionsDataEvents}
              value={selectedOption}
              onChange={handleDropdownChange}
              placeholder="Select Tournament"
            />
          </div>
        </div>
        <div className="content-section container register-team-page leaderboard-page">
          <div className="container mt-2">
            <h1 className="title fs-4">{t("registeredTeams")}</h1>

            {loading ? (
              <div className="loader-container">
                <div className="loader"></div>
              </div>
            ) : filteredRecords?.length > 0 ? (
              <>
                <div className="table-row my-2">
                  <Table
                   tableType ={"ToggleRemove"}
                    columns={RegisterTableHeader}
                    data={currentItems}
                    isEditable={false}
                    isDeletable={false}
                  />
                </div>

                {filteredRecords?.length > itemsPerPage && (
                  <ReactPaginate
                    previousLabel={<FaAngleLeft />}
                    nextLabel={<FaAngleRight />}
                    breakLabel={"..."}
                    pageCount={Math.ceil(filteredRecords.length / itemsPerPage)}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={3}
                    onPageChange={handlePageClick}
                    containerClassName={"pagination"}
                    pageClassName={"page-item"}
                    pageLinkClassName={"page-link"}
                    previousClassName={"page-item"}
                    previousLinkClassName={"page-link"}
                    nextClassName={"page-item"}
                    nextLinkClassName={"page-link"}
                    breakClassName={"page-item"}
                    breakLinkClassName={"page-link"}
                    activeClassName={"active"}
                  />
                )}
              </>
            ) : (
              <div className="text-center my-3">No Data Found</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TournamentRegistrationsRecords;
