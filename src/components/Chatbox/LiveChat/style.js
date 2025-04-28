import Styled from "styled-components";
const LiveChatWrpper = Styled.div`

.live-wrapper {
  position: relative;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  font-family: sans-serif;
}



.live-background {
  width: 100%;
  height: 398px;
  object-fit: cover;
}



.live-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  background:#EF0713;
  color: white;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 9px;
}

.live-badge div{
width:3.5494444370269775px;
height:3.5494444370269775px;
border-radius:50%;
background-color:white;
margin-right: 4px;
}


.live-actions {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 12px;
}

.live-actions button {
   width:12.95px;
  height:12.95px
  cursor: pointer;
}


.live-comments {
  position: absolute;
  bottom: 70px;
  left: 12px;
  right: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.comment {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;

}

.comment-content {
  display: flex;
  flex-direction: column;
  font-size: 7.57px;
  backdrop-filter: blur(2px);
}

.highlighted-comment {
 
 opacity: 0.5;
  
  
}

.username {
  font-weight: 600;
  font-size: 10px;
}

.text {
  font-weight: 400;
  opacity: 0.9;
}

/* Comment input bar */
.comment-input {
  position: absolute;
  bottom: 16px;
  left: 0;
  right: 0;
  background: #FFFFFF33;
  display: flex;
  align-items: center;
  padding: 8px 12px;
  margin-inline: 8px;
  border-radius: 6.41px;
}

.comment-input input {
  flex: 1;
  border: none;
  background: transparent;
  color: white;
  font-size: 14px;
  outline: none;
}

.comment-input input::placeholder {
  flex: 1;
  border: none;
  background: transparent;
  color: white;
  font-size: 11px;
  font-weight: 400;
  outline: none;
}
.comment-input button {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
}

`;
export default LiveChatWrpper;
