import React, { useState, useEffect } from "react";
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
  const [blueMarlineCoveChampionship, setBlueMarlineCoveChampionship] = useState([]);
  const [Burunu, setBurunu] = useState([]);
  const [WestEndMeat, setWestEndMeat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatSection, setChatSection] = useState(defaultChatState);
  const [optionsData, setOptionsData] = useState([]);
  const optionsDataEvents = optionsData.map((x) => ({
    value: x.slug,
    label: x.name,
    id: x.id
  }));
  const getTournamentRecord = async (id) => {
    setLoading(true);
    try {
      const response = await EventId(id)
      const captains = response?.data?.registeredTeams
      if (response?.data?.eventSlug === 'burunu-boma') {
        setBurunu(captains);
      }
      if (response?.data?.eventSlug === 'west-end-meatfish-mania') {
        setWestEndMeat(captains);
      }

    } catch (err) {
      console.log("Error : ", err);
    }

    setLoading(false);
  };

  const AllTournamentEventsRecord = async () => {
    setLoading(true);
    try {
      const response = await AllTournamentEvents();
      if (response) {
        const blockedSlugs = ['blue-marlin-cove-championship', 'blue-marlin-cove-wahoo-open'];
  
        const filteredEvents = response.data.tournaments.filter(
          (event) => !blockedSlugs.includes(event.slug)
        );
  
        setOptionsData(filteredEvents);
  
        if (filteredEvents.length > 0) {
          const firstEvent = filteredEvents[4];
          setSelectedOption({ label: firstEvent.name, value: firstEvent.slug, id: firstEvent.id });
          setTournament(firstEvent.slug);
          getTournamentRecord(firstEvent.id);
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
    getTournamentRecord(selected?.id)
  };


  useEffect(() => {
    AllTournamentEventsRecord()
  }, []);

  return (
    <>
         <Helmet>
                  <title>FlyZone | AI Powered IT Solutions for Sports & Entertainment Industry 
                  </title>
                  <meta
                    name="description"
                    content=" Discover FlyZone's AI-driven IT solutions tailored for the sports and entertainment industry, enhancing engagement, operations, security, and fan experience."
                  />
                  <link rel="canonical" href="https://flyzone.ai/" />
                  <meta name="keywords" content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience" />
                  <meta property="og:url" content="https://flyzone.ai/" />
                  <meta property="og:type" content="website" />
                </Helmet>
    <div
      className={`row ${chatSection ? "flex-column-reverse flex-lg-row " : ""
        }`}
    >
      <div className="w-full">
        <section
          className={`leaderboard-page ${label ? "" : "layout-space"}`}
        >
          <div>
            <div
              className={` d-flex align-items-center  filter-row pb-4 ${pageType === "home"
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
              <>
                {tournament === "blue-marlin-cove-wahoo-open" && (
                  <WahooOpenLeaderBoard
                    blueMarlineCovewahooOpen={blueMarlineCoveWahooOpen}
                  />
                )}
                {tournament === "blue-marlin-cove-championship" && (
                  <ChampionshipLeaderBoard
                    blueMarlineChampionSip={blueMarlineCoveChampionship}
                  />
                )}
                {tournament === "chub-cay-classic-2025" && (
                  <div className="d-flex flex-column flex-lg-row gap-4">
                    <div className="left-leadberboard">
                      <ChubClayClassicLeaderBoard
                        // chubClayClassic={chubClayClassic}
                        pageType={pageType}
                      />
                    </div>
                    {/* {pageType === "home" && (
                        <ChatBox
                          user={user}
                          commentnew={commentnew}
                          optionsData={optionsData}
                          selectedOption={selectedOption}
                          setSelectedOption={setSelectedOption}
                          message={message}
                          setMessage={setMessage}
                          handleReplySubmit={handleReplySubmit}
                          isSending={isSending}
                        />
                      )} */}
                  </div>
                )}
                {tournament === "chub-cay-open-2025" && (
                  <div className="d-flex flex-column flex-lg-row gap-4">
                    <div className="left-leadberboard">
                      <ChubClayOpen
                        // chubClayClassic={chubClayOpen}
                        pageType={pageType}
                      />
                    </div>
                    {/* {pageType === "home" && (
                        <ChatBox
                          user={user}
                          commentnew={commentnew}
                          optionsData={optionsData}
                          selectedOption={selectedOption}
                          setSelectedOption={setSelectedOption}
                          message={message}
                          setMessage={setMessage}
                          handleReplySubmit={handleReplySubmit}
                          isSending={isSending}
                        />
                      )} */}
                  </div>
                )}
                {tournament === "chub-cay-invitational-2025" && (
                  <div className="d-flex flex-column flex-lg-row gap-4">
                    <div className="left-leadberboard">
                      <ChubClayInvitational
                        // chubClayClassic={chubClayInvitational}
                        pageType={pageType}
                      />
                    </div>
                    {/* {pageType === "home" && (
                   <ChatBox
                     user={user}
                     commentnew={commentnew}
                     optionsData={optionsData}
                     selectedOption={selectedOption}
                     setSelectedOption={setSelectedOption}
                     message={message}
                     setMessage={setMessage}
                     handleReplySubmit={handleReplySubmit}
                     isSending={isSending}
                   />
                 )} */}
                  </div>
                )}
                {tournament === "burunu-boma" && (
                  <div className="d-flex flex-column flex-lg-row gap-4">
                    <div className="left-leadberboard">
                      <BurunuBoma
                        event={Burunu}
                        pageType={pageType}
                      />
                    </div>
                    {/* {pageType === "home" && (
                   <ChatBox
                     user={user}
                     commentnew={commentnew}
                     optionsData={optionsData}
                     selectedOption={selectedOption}
                     setSelectedOption={setSelectedOption}
                     message={message}
                     setMessage={setMessage}
                     handleReplySubmit={handleReplySubmit}
                     isSending={isSending}
                   />
                 )} */}
                  </div>
                )}

                {tournament === "west-end-meatfish-mania" && (
                  <div className="d-flex flex-column flex-lg-row gap-4">
                    <div className="left-leadberboard">
                      <WestEndMeatfishMania
                        event={WestEndMeat}
                        pageType={pageType}
                      />
                    </div>
                    {/* {pageType === "home" && (
                   <ChatBox
                     user={user}
                     commentnew={commentnew}
                     optionsData={optionsData}
                     selectedOption={selectedOption}
                     setSelectedOption={setSelectedOption}
                     message={message}
                     setMessage={setMessage}
                     handleReplySubmit={handleReplySubmit}
                     isSending={isSending}
                   />
                 )} */}
                  </div>
                )}
              </>
            )}

            {/* {!loading && tournament === "Blue Marline Cove Wahoo Open" && (
                <WahooOpenLeaderBoard
                  blueMarlineCovewahooOpen={blueMarlineCoveWahooOpen}
                />
              )} */}
            {/* {!loading && tournament === "Blue Marline Cove Championship" && (
                <ChampionshipLeaderBoard
                  blueMarlineChampionSip={blueMarlineCoveChampionship}
                />
              )} */}
            {/* {!loading && tournament === "Chub Cay Classic" && (
                <div className=" d-flex flex-column flex-lg-row gap-4">
                  <div className="left-leadberboard">
                    <ChubClayClassicLeaderBoard
                      chubClayClassic={chubClayClassic}
                      pageType={pageType}
                    />
                  </div>
                  {pageType === "home" && (
                    <ChatBox
                      user={user}
                      commentnew={commentnew}
                      optionsData={optionsData}
                      selectedOption={selectedOption}
                      setSelectedOption={setSelectedOption}
                      message={message}
                      setMessage={setMessage}
                      handleReplySubmit={handleReplySubmit}
                      isSending={isSending}
                    />
                  )}
                </div>
              )} */}

            {/* {!loading && tournament === "Chub Cay Open" && (
                <div className=" d-flex flex-column flex-lg-row gap-4">
                  <div className="left-leadberboard">
                    <ChubClayOpen
                      chubClayClassic={chubClayOpen}
                      pageType={pageType}
                    />
                  </div>
                  {pageType === "home" && (
                    <ChatBox
                      user={user}
                      commentnew={commentnew}
                      optionsData={optionsData}
                      selectedOption={selectedOption}
                      setSelectedOption={setSelectedOption}
                      message={message}
                      setMessage={setMessage}
                      handleReplySubmit={handleReplySubmit}
                      isSending={isSending}
                    />
                  )}
                </div>
              )} */}
            {/* {!loading && tournament === "Chub Cay Invitational" && (
                <div className=" d-flex flex-column flex-lg-row gap-4">
                  <div className="left-leadberboard">
                    <ChubClayInvitational
                      chubClayClassic={chubClayInvitational}
                      pageType={pageType}
                    />
                  </div>
                  {pageType === "home" && (
                    <ChatBox
                      user={user}
                      commentnew={commentnew}
                      optionsData={optionsData}
                      selectedOption={selectedOption}
                      setSelectedOption={setSelectedOption}
                      message={message}
                      setMessage={setMessage}
                      handleReplySubmit={handleReplySubmit}
                      isSending={isSending}
                    />
                  )}
                </div>
              )} */}
          </div>
        </section>
      </div>
    </div>
    </>
  );
};

export default LeaderBoard;
