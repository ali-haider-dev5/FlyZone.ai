import React, { useState, useEffect } from "react";
import axios from "axios";
import Pusher from "pusher-js";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { convertToFormData } from "../../utils/helpers";
//component
import WahooOpenLeaderBoard from "../../components/LeaderBoard/BlueMarlineCoveWahooOpen";
import ChampionshipLeaderBoard from "../../components/LeaderBoard/BlueMarlineChampionship";
import ChubClayClassicLeaderBoard from "../../components/LeaderBoard/ChubClayClassic";
import ChubClayOpen from "../../components/LeaderBoard/ChubClayOpen";
import ChubClayInvitational from "../../components/LeaderBoard/ChubClayInvitational";
import Select from "../../components/Select";
import Input from "../../components/Input";
import Button from "../../components/Button";
//images
import MeatFishMania from "../../assets/images/west-end-meatfish-mania_large.svg";
import MeatFishMadness from "../../assets/images/west_end_meatfish_madness.svg";
import ChatUser from "../../assets/images/chat-user.svg";
//Redux 
import {getChatThread,getThread,getComments} from '../../slices/chatSlice';
import { useSelector, useDispatch } from 'react-redux'

const LeaderBoard = ({ footer, show, label, chatBox }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const [tournament, setTournament] = useState("Chub Cay Classic");
  const [selectedOption, setSelectedOption] = useState(null);
  const [blueMarlineCoveWahooOpen, setBlueMarlineCoveWahooOpen] = useState([]);
  const [blueMarlineCoveChampionship, setBlueMarlineCoveChampionship] = useState([]);
  const [chubClayClassic, setChubClayClassic] = useState([]);
  const [chubClayOpen, setChubClayOpen] = useState([]);
  const [chubClayInvitational, setChubClayInvitational] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatSection, setChatSection] = useState(false);
  const {data,loading:loadingThread,commentData}= useSelector(state =>state.chat);
  

  useEffect(() => {
    getTournamentRecord();
    dispatch(getChatThread(tournament))
  }, [tournament]);

  const getTournamentRecord = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        "https://flyzone.ai/flyzone_laravel/api/tournaments",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data) {
        const getWahooOpen = response.data?.filter(
          (record) =>
            record.tournament_category === "Blue Marlin Cove Wahoo Open"
        );
        if (getWahooOpen.length > 0) {
          setBlueMarlineCoveWahooOpen(getWahooOpen);
        }

        const getChampionship = response.data?.filter(
          (record) =>
            record.tournament_category === "Blue Marlin Cove Championship"
        );
        if (getChampionship.length > 0) {
          setBlueMarlineCoveChampionship(getChampionship);
        }
        const getChubClayClassic = response.data?.filter(
          (record) => record.tournament_category === "Chub Cay Classic"
        );
        if (getChubClayClassic.length > 0) {
          setChubClayClassic(getChubClayClassic);
        }
        const getChubClayOpen = response.data?.filter(
          (record) => record.tournament_category === "Chub Cay Open"
        );
        if (getChubClayClassic.length > 0) {
          setChubClayOpen(getChubClayOpen);
        }

        const getChubClayInvitational = response.data?.filter(
          (record) => record.tournament_category === "Chub Cay Invitational"
        );
        if (getChubClayInvitational.length > 0) {
          setChubClayInvitational(getChubClayInvitational);
        }
      }
    } catch (err) {
      console.log("Error : ", err);
    }

    setLoading(false);
  };

  const handleDropdownChange = (e) => {
    const value = e.target.options[e.target.selectedIndex].value;
    setTournament(value);
    if(chatSection){
      dispatch(getChatThread(value.trim()))
    }
  };
  const tournaments = [
    {
      id: "meatfish-mania",
      image: MeatFishMania,
      date: "May 8th to 10th, 2025",
      isRegistrationOpen: false, // Set to false if registration is closed
    },
    {
      id: "meatfish-madness",
      image: MeatFishMadness,
      date: "April 24th to 26th, 2025",
      isRegistrationOpen: false, // Registration closed
    },
  ];

  const TournamentCard = ({ image, date, link, isRegistrationOpen }) => {
    return (
      <div className="col-lg-6 col-md-12">
        <div
          className="first-banner"
          onClick={(e) => {
            if (!isRegistrationOpen) return; // Prevent navigation if registration is closed
            navigate(link);
          }}
        >
          <div>
            <img src={image} alt="Tournament Banner" />
          </div>
          <div className="d-flex flex-column info-event align-items-end gap-1">
            <h4>Happening From</h4>
            <span>{date}</span>
            <span className="d-flex gap-2">
              <button
                className="btn btn-white mt-2"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent parent div click
                  navigate(link);
                }}
              >
                Learn More
              </button>
              <button
                className="btn btn-black mt-2"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent parent div click
                  if (isRegistrationOpen) {
                    navigate(link);
                  }
                }}
                disabled={!isRegistrationOpen}
              >
                {isRegistrationOpen ? "Register Now" : "Registration "}
              </button>
            </span>
          </div>
        </div>
      </div>
    );
  };

  const [chatInfo, setChatInfo] = useState([
    {
      img: ChatUser,
      time: "14 Min",
      description:
        "That's a fantastic new app feature. You and your team did an excellent job of incorporating user testing feedback.",
    },
  ]);

  const [message, setMessage] = useState("");


  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const OptionsData = data?.map((x => ({
    label:x.name,
    value:x.id
  })))

  const comment = data?.filter(x=> x.name === selectedOption?.value);


  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const pusher = new Pusher("7678393602fcc00cef7b", {
      cluster: "ap2",
    });

    const channel = pusher.subscribe("my-channel");

    channel.bind("my-event", (data) => {
      setMessages((prev) => [...prev, data.message]);
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  const handleSendMessage = () => {
    if (message?.trim() === "") return;

    const newChat = {
      img: ChatUser,
      time: "Just now",
      description: message,
    };
    setChatInfo([...chatInfo, newChat]);
    setMessage("");
    const userObject={
      "thread_id":selectedOption?.value,
      "message":message,
    }
    const formData = convertToFormData(userObject);
    dispatch(getThread(formData))
    
  };

  return (
    <div className="container">
      {label && <p className="leaderboard-p text-center">{tournament}</p>}
      <div className="row ">
        <div className={chatSection ? "col-lg-8" : "col-lg-12"}>
          <section
            className={`leaderboard-page ${label ? "" : "layout-space"}`}
          >
            <div>
                <div className="my-2 filter-row d-flex justify-content-end align-items-center gap-4">
                  <div>
                    <select
                      id="dropdown"
                      className="form-select custom-select"
                      onChange={handleDropdownChange}
                      name="touranment"
                      value={tournament}
                    >
                      <option value="Chub Cay Classic">Chub Cay Classic</option>
                      <option value="Chub Cay Open">Chub Cay Open</option>
                      <option value="Chub Cay Invitational">
                        Chub Cay Invitational
                      </option>
                      {/* <option value="Blue Marlin Cove Wahoo Open">
                        Blue Marline Cove Wahoo Open
                      </option>
                      <option value="Blue Marlin Cove Championship">
                        Blue Marline Cove Championship
                      </option> */}
                    </select>
                  </div>
                  <div>
                    {chatBox ? <Button text={!chatSection ? "live Chat" : "Hide Chat"} height="38px" onClick={()=>setChatSection(!chatSection)} />  : null}  
                    </div>
                </div>

              {loading && (
                <div className="loader-container">
                  <div className="loader"></div>
                </div>
              )}

              {!loading && tournament === "Blue Marline Cove Wahoo Open" && (
                <WahooOpenLeaderBoard
                  blueMarlineCovewahooOpen={blueMarlineCoveWahooOpen}
                />
              )}

              {!loading && tournament === "Blue Marline Cove Championship" && (
                <ChampionshipLeaderBoard
                  blueMarlineChampionSip={blueMarlineCoveChampionship}
                />
              )}

              {!loading && tournament === "Chub Cay Classic" && (
                <ChubClayClassicLeaderBoard chubClayClassic={chubClayClassic} />
              )}
              {!loading && tournament === "Chub Cay Open" && (
                <ChubClayOpen chubClayClassic={chubClayOpen} />
              )}
              {!loading && tournament === "Chub Cay Invitational" && (
                <ChubClayInvitational chubClayClassic={chubClayInvitational} />
              )}
            </div>
          </section>
          <p className="leaderboard_para mt-4">
            All payouts are unofficial. Displayed payouts may change throughout
            the tournament and may not reflect final amounts.
          </p>
        </div>
        {chatSection && (
          <div className="col-lg-4">
            <div className="chat-box">
              <div className="chat-header">
                <div className="d-flex justify-content-between">
                  <div className="d-flex flex-column">
                    <span className="fw-bold">Comments</span>
                    <span>{comment[0]?.replies || 0} Comments </span>
                  </div>
                  <div className="select-width">
                    <Select loading={loadingThread} options={OptionsData} onChange={(selected)=>{
                      dispatch(getComments(selected?.value))
                      setSelectedOption(selected)
                      }} />
                  </div>
                </div>
              </div>
              <div className="chat-body">
                {commentData?.map((chat, index) => {
                  return (
                    <div className="d-flex flex-column align-items-end">
                      <div className="d-flex gap-2 align-items-center justify-content-end">
                        <img src={chat.img} alt="no-user-image" />
                        <span className="time">{new Date(chat?.time).toLocaleString()}</span>
                      </div>
                      <p className="chat-message">{chat.message}</p>
                    </div>
                  );
                })}
              </div>
              <div className="chat-input-box">
                <div>
                  <Input
                    as="textarea"
                    placeholder="Add Message Here"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown} // Added Enter key event
                  />
                </div>
                <div className="send-box">
                  <Button text="Send" onClick={handleSendMessage} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {show ? (
        ""
      ) : (
        <>
          <div className="container mb-5" style={{marginTop : '4rem'}}>
            <div className="text-center mb-3">
              <b>See what’s coming next in FlyZone Fishing world:</b>
            </div>
            <div className="row">
              {tournaments?.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  image={tournament.image}
                  date={tournament.date}
                  link={`/tournaments/west-end-${tournament.id}`}
                  isRegistrationOpen={tournament.isRegistrationOpen}
                />
              ))}
            </div>
          </div>{" "}
        </>
      )}
    </div>
  );
};

export default LeaderBoard;