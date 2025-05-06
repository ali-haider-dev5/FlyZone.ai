import Styled from "styled-components";
const NextEventsWrpper = Styled.div`
.event-main{
width:33.33%;

}
.event-card-1 {
  background-position: right;
  background-repeat: no-repeat;
  background-size: cover;
  width: 100%;
  border-radius: 8px;
  transition: all 0.3s ease-in-out;
  position: relative;
  border: 0.8px solid #CACACA;
  padding : 25px;
}

.event-date {
font-size: 36px;
}

.event-buttons{
width:100%;
}
.event-buttons .btn{
  padding: 6px 32px;
}

.event-button{
padding-block: 15px;
font-size: 23px !important;
}


.event-image {
  width: 100%;
  height: 100%;
  object-fit: scale-down;
  // height : 200px;
}
.event-name{
  color:#2C5B91;
  font-size:22px;
  font-weight:700;
  font-style: italic;
}
  .event-h5{
  color: #2C5B91;
font-style: italic;
font-weight: 700;
font-size: 65px;
// height : 70px;
  }

.event-left{
width : 100%;
}


.event-right{
// text-align : center ;
// width : 100%;
width: 73vw;
height: 422px;

}
.event-img{
width : 40%;
}

.event-btn-1 {
border-radius: 1.733px;
background: #EEE;
text-transform: uppercase;
font-weight: 600;
font-size : 10px;

}
#event-btn-2{
background: black;
color : white;

}
.main-event-section{
display : flex;
gap : 5px
}
@media screen and (max-width: 600px) {
.event-image{
width : 100%;
}
.main-event-section{
gap : 10px
}
.event-card-1 {
padding : 12px;
}
}

`;

export default NextEventsWrpper;
