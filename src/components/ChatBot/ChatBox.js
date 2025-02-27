import React from "react";
import "./ChatBot.css";
import ChatBot_Image from "../../assets/images/chatbot-icon.png";
import Send_Text_Image from "../../assets/images/send_icon.png";

const ChatBox = () => {
  return (
    <div className="chatbot">
      <header>
        <div className="header-container">
          <div className="header_icon">
            <img src={ChatBot_Image} alt="" />
          </div>
          <div className="header-detail">
            <div className="heading">Flyzone Chatbot</div>
            <div className="sub-heading">24/7 support bot</div>
          </div>
        </div>
      </header>
      <ul class="chatbox">
        <li class="chat incoming">
          <span>
            <img src={ChatBot_Image} alt="" />
          </span>
          <p>
            How can I help you today. How can I help you today. How can I help
            you today. How can I help you today. How can I help you today. How
            can I help you today.
          </p>
        </li>
        <li class="chat outgoing">
          <p>
            Hi there 👋
            <br />
            How can I help you today?
          </p>
        </li>
        <li class="chat incoming">
          <span>
            <img src={ChatBot_Image} alt="" />
          </span>
          <p>
            How can I help you today. How can I help you today. How can I help
            you today. How can I help you today. How can I help you today. How
            can I help you today.
          </p>
        </li>
        <li class="chat outgoing">
          <p>
            Hi there 👋
            <br />
            How can I help you today?
          </p>
        </li>
      </ul>
      <div class="chat-input">
        <textarea
          placeholder="Send Message..."
          spellcheck="false"
          required
        ></textarea>
        <span id="send-btn">
          <img src={Send_Text_Image} alt="" />
        </span>
      </div>
    </div>
  );
};

export default ChatBox;
