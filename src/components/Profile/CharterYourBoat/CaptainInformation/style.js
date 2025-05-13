import styled from "styled-components";

export const CaptainInformationWrapper = styled.div`
 .captain-img {
  height: 260px;
  width: 50%;
}

.captain-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px; 
}

  .captain-info {
    color: #403e3e;
    font-size: 16px;
    font-weight: 500;
    padding-block: 4px;
  }

  .captain-field input {
    background-color: #f9f9f9;
    border-radius: 8px;
  }

  .form-gradient {
    background: linear-gradient(to bottom, #0771ef, #15aafc);
    border-radius: 8px;
    color: #ffffff;
  }

  .form-gradient::placeholder {
    color: #ffffff;
    opacity: 1;
  }

  .boat-info {
    width: 50%;
    padding-inline: 8px;
  }
  .boat-info-img {
    width: 50%;
  }
  .boat-sub-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .boat-div {
    background-color: #f9f9f9;
    border-radius: 8px;
    padding: 6px;
  }
  .circle {
    width: 6px;
    height: 6px;
    background-color: #04b0fe;
    border-radius: 50%;
  }
`;
