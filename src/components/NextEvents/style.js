import Styled from "styled-components";

const NextEventsWrpper = Styled.div`

  .event-container {
    width: 100%;
  }

  .event-main {
    width: 33.33%;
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
    padding: 25px;
  }

  .event-card-2 {
    background-position: right;
    background-repeat: no-repeat;
    background-size: cover;
    width: 100%;
    border-radius: 8px;
    transition: all 0.3s ease-in-out;
    position: relative;
    border: 0.8px solid #CACACA;
    padding: 15px;
  }

  .sub-event-heading {
    font-size: 31px;
    color: #2C5B91;
  }

  .sub-event-date {
    font-size: 17px;

  }

  .event-date {
    font-size: 26px;


  @media screen and (max-width: 1024px) {
   font-size: 17px;
}
  }

  .event-buttons {
    width: 100%;
  }

  .event-buttons .btn {
    padding: 6px 32px;
  }

  .event-button {
    padding-block: 10px;
    font-size: 18px !important;

      @media screen and (max-width: 1024px) {
     padding-block: 6px;
    font-size: 10px !important;
}
  }

  .sub-event-button {
    padding-block: 6px;
    font-size: 10px !important;
  }

  .event-image {
    width: 100%;
    height: 100%;
    object-fit: scale-down;
  }

  .event-name {
    color: #2C5B91;
    font-size: 22px;
    font-weight: 700;
    font-style: italic;
  }

  .event-h5 {
    color: #2C5B91;
    font-style: italic;
    font-weight: 700;
    font-size: 45px;

    @media screen and (max-width: 1024px) {
      font-size: 31px;
    }
  }

  .event-left {
    width: 100%;
  }

  .event-right {
    width: 56vw;
    height: 322px;

    @media screen and (max-width: 1024px) {
      width: 20vw;
      height: 230px;
    }

     @media screen and (max-width: 768px) {
      width: 40vw;
      height: 230px;
    }
         @media screen and (max-width: 640px) {
      width: 75vw;
      height: 230px;
    }

    
  }

  .sub-event-right {
    width: 20vw;
    height: 230px;

     @media screen and (max-width: 768px) {
      width: 40vw;
      height: 230px;
    }
        @media screen and (max-width: 640px) {
      width: 75vw;
      height: 230px;
    }
  }

  .event-img {
    width: 40%;
  }

  .event-btn-1 {
    border-radius: 6px;
    background: #EEE;
    text-transform: uppercase;
    font-weight: 600;
    font-size: 10px;
  }

  #event-btn-2 {
    background: black;
    color: white;
  }

  .main-event-section {
    display: flex;
    gap: 12px;
  }

  @media screen and (max-width: 600px) {
    .event-image {
      width: 100%;
    }

    .main-event-section {
      gap: 20px;
    }

    .event-card-1 {
      padding: 12px;
    }
  }

`;

export default NextEventsWrpper;
