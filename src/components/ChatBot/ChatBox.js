import React, { useState, useEffect, useRef } from "react";
import "./ChatBot.css";
import ChatBot_Image from "../../assets/images/chatbot-icon.png";
import Send_Text_Image from "../../assets/images/send_icon.png";
import Close_Chat_Icon from "../../assets/images/chat-close-icon.png";
import axios from "axios";

const ChatBox = ({ closeChatBox }) => {
  const [messages, setMessages] = useState([
    { type: "incoming", text: "Hey, how can I help you today?" },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatBoxRef = useRef(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

<<<<<<< HEAD
  const handleSendMessage = async () => {
    if (inputText.trim() === "") return;

    const userMessage = { type: "outgoing", text: inputText };
=======
  const handleSendMessage = async (message = "") => {
    const safeMessage = typeof message === "string" ? message.trim() : "";
    const safeInputText = typeof inputText === "string" ? inputText.trim() : "";
    if (safeMessage === "" && safeInputText === "") return;
    const token = localStorage.getItem('authToken'); 
    const outgoingMessage = safeMessage || safeInputText;
    setIsLoading(true);

    const userMessage = { type: "outgoing", text: outgoingMessage };
>>>>>>> aa68c80 (new-api-added)
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputText("");

    setIsLoading(true);
    try {
      const formData = new FormData();
<<<<<<< HEAD
      formData.append("query", inputText);

      const response = await axios.post(
<<<<<<< HEAD
        "http://10.229.220.21/api/chat_form",
=======
        `${process.env.REACT_APP_DEV_URL}/api/chat_form`,
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
        formData,
=======
      formData.append("prompt", outgoingMessage);
      const dataSend={
        prompt:outgoingMessage
      }

      const response = await axios.post(
        `${process.env.REACT_APP_DEV_URL}/chat/ask-chatbot`,
        dataSend,
>>>>>>> aa68c80 (new-api-added)
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, 
          },
        }
      );
  
      if (response.status === 200) {
<<<<<<< HEAD
        const botMessage = { type: "incoming", text: response.data };
=======
        const botMessage = {
          type: "incoming",
          text: response.data.data
            .replace(/\s*\n\s*/g, " ")
            .replace(/>\s+</g, "><")
            .replace(/\*\*(.*?)\*\*/g, "<br><b>$1</b><br>"),
        };

>>>>>>> aa68c80 (new-api-added)
        setMessages((prevMessages) => [...prevMessages, botMessage]);
      } else {
        const errorMessage = {
          type: "incoming",
          error: true,
          text: "Sorry, something went wrong. Please try again later.",
        };
        setMessages((prevMessages) => [...prevMessages, errorMessage]);
      }
    } catch (error) {
      const errorMessage = {
        type: "incoming",
        error: true,
        text: "Sorry, something went wrong. Please try again later.",
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    }
    setIsLoading(false);
  };

  return (
    <div className="chatbot">
      <header className="chatbot-header">
        <div className="header-container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <div className="header_icon">
              <img src={ChatBot_Image} alt="Chatbot Icon" />
            </div>
            <div className="header-detail">
              <div className="heading">Ask Fly Anything</div>
              <div className="sub-heading">24/7 support bot</div>
            </div>
          </div>
          <div className="close-chat-btn text-end" onClick={closeChatBox} role="button">
            <img src={Close_Chat_Icon} alt="Close Chat" className="w-50" />
          </div>
        </div>
        <img
          className="header_close_img"
          src={Close_Chat_Icon}
          alt=""
          onClick={closeChatBox}
        />
      </header>

      <ul className="chatbox" ref={chatBoxRef}>
<<<<<<< HEAD
=======
        {messages.length === 0 &&
          <div className="custom-messages">
            <div
              className="suggstion-chat"
              onClick={(e) => {
                if (isLoading) return;
                e.preventDefault();
                handleSendMessage("Details about upcoming tournaments");
              }}
            >
              <div>
                <img src={Chat_Suggestion_1} />
              </div>
              <div>
                <p>Details about upcoming tournaments</p>
              </div>
            </div>
            <div
              className="suggstion-chat"
              onClick={(e) => {
                if (isLoading) return;
                e.preventDefault();
                handleSendMessage("Starting a thread in forums");
              }}
            >
              <div>
                <img src={Chat_Suggestion_2} />
              </div>
              <div>
                <p>Starting a thread in forums</p>
              </div>
            </div>
            <div
              className="suggstion-chat"
              onClick={(e) => {
                if (isLoading) return;
                e.preventDefault();
                handleSendMessage("What FlyZone is offering?");
              }}
            >
              <div>
                <img src={Chat_Suggestion_3} />
              </div>
              <div>
                <p>What FlyZone is offering?</p>
              </div>
            </div>
          </div>}
>>>>>>> 105b659 (responsive changing)
        {messages.map((message, index) => (
          <li key={index} className={`chat ${message.type}`}>
            {message.type === "incoming" && (
              <span>
                <img src={ChatBot_Image} alt="Chatbot Icon" />
              </span>
            )}
            {message.error ? (
              <p className="error">{message.text}</p>
            ) : (
              <p>{message.text}</p>
            )}
          </li>
        ))}
        {isLoading && (
<<<<<<< HEAD
          <div className="loading">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
=======
          <span className="d-flex align-items-center gap-1">
            <span className="chat-box-icon">
              <img src={ChatBot_Image} alt="Chatbot Icon" />
            </span>
            <div className="loading">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          </span>
>>>>>>> 105b659 (responsive changing)
        )}
      </ul>

      <div className="chat-input">
        <textarea
          placeholder="Send Message..."
          spellCheck="false"
          required
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
        ></textarea>
        <span id="send-btn" onClick={handleSendMessage} disabled={isLoading}>
          <img src={Send_Text_Image} alt="Send Icon" />
        </span>
      </div>
    </div>
  );
};

export default ChatBox;
