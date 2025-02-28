import React, { useState } from "react";
import ChatBox from "./ChatBox";
import "./ChatBot.css";
import ChatBot_Image from "../../assets/images/chatbot-icon.png";

const ChatBotIcon = ({}) => {
  const [showChatBot, setShowChatBot] = useState(false);

  return (
    <>
      <button
        className="chatbot-toggler"
        onClick={() => setShowChatBot(!showChatBot)}
      >
        <img src={ChatBot_Image} alt="Chat bot icon" />
      </button>
      {showChatBot && <ChatBox closeChatBox={() => setShowChatBot(false)} />}
    </>
  );
};

export default ChatBotIcon;
