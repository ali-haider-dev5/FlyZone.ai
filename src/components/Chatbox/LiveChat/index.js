import React from "react";
import LiveChatWrpper from "./style";
import GalleryImage01 from "../../../assets/images/GalleryImage1.jpeg";
import { RiFullscreenExitLine } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { LuSendHorizontal } from "react-icons/lu";
import Avatar1 from "../../../assets/images/Avatar1.png";
import Avatar2 from "../../../assets/images/Avatar2.png";
import Avatar3 from "../../../assets/images/Avatar3.png";

function LiveChat() {
  return (
    <LiveChatWrpper>
      <div className="live-wrapper">
        <img src={GalleryImage01} alt="live" className="live-background" />

        <div className="d-flex flex-row align-items-center live-badge">
          <div></div>
          Live
        </div>

        <div className="live-actions">
          <button>
            <RiFullscreenExitLine color="white" />
          </button>
          <button>
            <IoCloseSharp color="white" />
          </button>
        </div>

        <div className="live-comments">
          {[
            { name: "Travis_sh18", text: "Love this!", avatar: Avatar1 },
            {
              name: "Travis_sh18",
              text: "Miss seeing you live",
              avatar: Avatar2,
            },
            { name: "Travis_sh18", text: "Love this!", avatar: Avatar3 },
            { name: "Travis_sh18", text: "Love this!", avatar: Avatar1 },
          ].map((comment, idx) => (
            <div
              className={`comment ${idx === 0 ? "highlighted-comment" : ""}`}
              key={idx}
            >
              <img className="avatar" src={comment.avatar} alt="avatar" />
              <div className="comment-content">
                <span className="username">{comment.name}</span>
                <span className="text">{comment.text}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="comment-input">
          <input type="text" placeholder="Add a comment" />
          <button>
            <LuSendHorizontal color="white" />
          </button>
        </div>
      </div>
    </LiveChatWrpper>
  );
}

export default LiveChat;
