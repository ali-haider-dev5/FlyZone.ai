import { useState, useEffect } from "react";
import { useGetAllTournamentEventMutation } from "../../features/tournaments/api";
import { useGetAllRegisterTournamentMutation } from "../../features/Registration/api";
import WahooOpenLeaderBoard from "../../components/LeaderBoard/BlueMarlineCoveWahooOpen";
import ChampionshipLeaderBoard from "../../components/LeaderBoard/BlueMarlineChampionship";
import ChubClayClassicLeaderBoard from "../../components/LeaderBoard/ChubClayClassic";
import ChubClayOpen from "../../components/LeaderBoard/ChubClayOpen";
import ChubClayInvitational from "../../components/LeaderBoard/ChubClayInvitational";
import Select from "../../components/Select";
import { TournamentProvider } from "../../components/TourementContext/tourmentContext";
import BurunuBoma from "../../components/LeaderBoard/BurunuBoma";
import WestEndMeatfishMania from "../../components/LeaderBoard/WestEndMeatfishMania";
import { Helmet } from "react-helmet";
import { BrunuBomaregisteredTeams } from "../../utils/BrunuBomaDummyData";
import DynamicLeaderboard from "../../components/LeaderBoard/DynamicLeaderBoard";

const LeaderBoard = ({
  show,
  label,
  chatBox,
  defaultChatState = false,
  pageType = "full",
}) => {
  const [AllTournamentEvents] = useGetAllTournamentEventMutation();
  const [EventId] = useGetAllRegisterTournamentMutation();
  const [tournament, setTournament] = useState("burunu-boma");
  const [selectedOption, setSelectedOption] = useState(null);
  const [blueMarlineCoveWahooOpen, setBlueMarlineCoveWahooOpen] = useState([]);
  const [blueMarlineCoveChampionship, setBlueMarlineCoveChampionship] =
    useState([]);
  const [loading, setLoading] = useState(false);
  const [chatSection, setChatSection] = useState(defaultChatState);
  const [tournamentId, setTournamentId] = useState(defaultChatState);

  const [optionsData, setOptionsData] = useState([]);

  const optionsDataEvents = optionsData.map((x) => ({
    value: x.slug,
    label: x.name,
    id: x.id,
  }));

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

        const filteredEvents = response.data.tournaments.filter(
          (event) => !blockedSlugs.includes(event.slug)
        );

        const sortedEvents = filteredEvents.sort(
          (a, b) => new Date(b.startDate) - new Date(a.startDate)
        );

        setOptionsData(sortedEvents);

        if (sortedEvents.length > 0) {
          const latestEvent = sortedEvents[1];
          setSelectedOption({
            label: latestEvent.name,
            value: latestEvent.slug,
            id: latestEvent.id,
          });
          setTournament(latestEvent.slug);
          setTournamentId(latestEvent.id);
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
    setTournamentId(selected.id);
  };

  useEffect(() => {
    AllTournamentEventsRecord();
  }, []);

  return (
    <>
      <Helmet>
        <title>
          FlyZone | AI Powered IT Solutions for Sports & Entertainment Industry
        </title>
        <meta
          name="description"
          content=" Discover FlyZone's AI-driven IT solutions tailored for the sports and entertainment industry, enhancing engagement, operations, security, and fan experience."
        />
        <link rel="canonical" href="https://flyzone.ai/" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div
        className={`row ${
          chatSection ? "flex-column-reverse flex-lg-row " : ""
        }`}
      >
        <div className="w-full">
          <section
            className={`leaderboard-page ${label ? "" : "layout-space"}`}
          >
            <div>
              <div
                className={` d-flex align-items-center  filter-row pb-4 ${
                  pageType === "home"
                    ? "justify-content-center"
                    : "container justify-content-end"
                }`}
              >
                <div>
                  <TournamentProvider>
                    <Select
                      options={optionsDataEvents}
                      value={selectedOption}
                      onChange={handleDropdownChange}
                      placeholder="Select Tournament"
                    />
                  </TournamentProvider>
                </div>
              </div>

              {loading ? (
                <div className="loading-screen d-flex justify-content-center align-items-center my-5">
                  <div
                    className="spinner-border text-primary"
                    role="status"
                    style={{ width: "3rem", height: "3rem" }}
                  >
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                (() => {
                  switch (tournament) {
                    case "blue-marlin-cove-wahoo-open":
                      return (
                        <WahooOpenLeaderBoard
                          blueMarlineCovewahooOpen={blueMarlineCoveWahooOpen}
                        />
                      );
                    case "blue-marlin-cove-championship":
                      return (
                        <ChampionshipLeaderBoard
                          blueMarlineChampionSip={blueMarlineCoveChampionship}
                        />
                      );
                    case "chub-cay-classic-2025":
                      return (
                        <div className="d-flex flex-column flex-lg-row gap-4">
                          <div className="left-leadberboard">
                            <ChubClayClassicLeaderBoard pageType={pageType} />
                          </div>
                        </div>
                      );
                    case "chub-cay-open-2025":
                      return (
                        <div className="d-flex flex-column flex-lg-row gap-4">
                          <div className="left-leadberboard">
                            <ChubClayOpen pageType={pageType} />
                          </div>
                        </div>
                      );
                    case "chub-cay-invitational-2025":
                      return (
                        <div className="d-flex flex-column flex-lg-row gap-4">
                          <div className="left-leadberboard">
                            <ChubClayInvitational pageType={pageType} />
                          </div>
                        </div>
                      );
                    case "burunu-boma":
                      return (
                        <div className="d-flex flex-column flex-lg-row gap-4">
                          <div className="left-leadberboard">
                            <BurunuBoma
                              event={BrunuBomaregisteredTeams}
                              pageType={pageType}
                            />
                          </div>
                        </div>
                      );
                    default:
                      return (
                        <div className="d-flex flex-column flex-lg-row gap-4">
                          <div className="left-leadberboard">
                            <DynamicLeaderboard
                              tournamentId={tournamentId}
                              pageType={pageType}
                            />
                          </div>
                        </div>
                      );
                  }
                })()
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default LeaderBoard;
