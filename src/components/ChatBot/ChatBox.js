import React, { useState, useEffect, useRef } from "react";
import "./ChatBot.css";
import ChatBot_Image from "../../assets/images/chatbot-icon.png";
import Send_Text_Image from "../../assets/images/send_icon.png";
import Close_Chat_Icon from "../../assets/images/chat-close-icon.png";
import axios from "axios";

const ChatBox = ({ closeChatBox }) => {
  const [messages, setMessages] = useState([
    { type: "incoming", text: `<div>Hey, how can I help you today?</div>` },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatBoxRef = useRef(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (inputText.trim() === "") return;

    const userMessage = { type: "outgoing", text: inputText };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputText("");

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("query", inputText);

      const response = await axios.post(
        "https://flyzone.ai/flyzone_laravel/api/chat_form",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const cleanedResponse = response;

      if (response.status === 200) {
        // const botMessage = {
        //   type: "incoming",
        //   text: response.data
        //     .replace(/\\n|\\/g, "")
        //     .replace(/<br\s*\/?>/g, " ")
        //     .replace(/<\/?em>/g, "")
        //     .replace(/<\/?strong>/g, "")
        //     .replace(/\s*\n\s*/g, " ")
        //     .replace(/>\s+</g, "><"),
        // };

        const botMessage = {
          type: "incoming",
          text: response.data
          .replace(/\s*\n\s*/g, " ")
          .replace(/>\s+</g, "><") 
          .replace(/\*\*(.*?)\*\*/g, "<br><b>$1</b><br>"),
        };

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
      <header>
        <div className="header-container">
          <div className="header_icon">
            <img src={ChatBot_Image} alt="Chatbot Icon" />
          </div>
          <div className="header-detail">
            <div className="heading">Ask Fly Anything</div>
            <div className="sub-heading">24/7 support bot</div>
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
        {messages.map((message, index) => (
          <li key={index} className={`chat ${message.type}`}>
            {message.type === "incoming" && (
              <span>
                <img src={ChatBot_Image} alt="Chatbot Icon" />
              </span>
            )}
            {message.type === "incoming" && (
              <div
                className="message"
                dangerouslySetInnerHTML={{ __html: message.text }}
              />
            )}
            {message.type === "incoming" && message.error && (
              <div className="error">
                <p className="margin-zero">{message.text}</p>
              </div>
            )}
            {message.type === "outgoing" && (
              <div className="message">
                <p className="margin-zero">{message.text}</p>
              </div>
            )}
          </li>
        ))}
        {isLoading && (
          <div className="loading">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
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
