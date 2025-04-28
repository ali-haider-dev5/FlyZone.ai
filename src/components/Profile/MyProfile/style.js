import styled from "styled-components";

export const MyProfileWrapper = styled.div`
  .edit-profile {
    margin-left: auto;
    padding: 4px 4px 10px;
  }
  .edit-profile button {
    border: 1px solid #0584fa;
    border-radius: 8px;
    background-color: #ffffff;
    padding: 10px 20px;
    color: #0584fa;
    font-size: 16px;
    font-weight: 600;
  }

  .form-data {
    gap: 10px;
  }

  .profile-data {
    width: 30%;
    background-color: #ffffff;
    border-radius: 12px;
    padding: 10px 10px 112px;
    position: relative;

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  .profile-form {
    width: 70%;
    border-radius: 12px;

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  .profile-data-img {
    position: absolute;
    top: -67px;
  }

  .profile-name {
    width: 100%;
    font-size: 30px;
    color: #0584fa;
    font-weight: 700;
    margin: 60px 0px 0px;
    text-align: center;
    padding-bottom: 10px;
    border-bottom: 1px solid #e6e6ea;
  }

  .info-item {
    font-size: 16px;
    font-weight: 400;
    color: #333;
    border-bottom: 1px solid #e6e6ea;
    padding-inline: 15px;
    padding-block: 20px;
  }

  .info-last-item {
    font-size: 16px;
    font-weight: 400;
    color: #333;
    padding-inline: 15px;
    padding-block: 20px;
  }

  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  .profile-form-section {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }

  .profile-form-section .profile-form-container {
    border-radius: 20px;
    background: #f7f9fb;
    max-width: 900px;
    padding: 0px 40px 20px;
    width: 100%;
  }

  .form-control::placeholder {
    color: #797979;
    font-size: 16px;
    font-weight: 400;
  }

  .profile-data-img-wrapper {
    position: relative;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    overflow: hidden;
    cursor: pointer;

    &:hover .overlay {
      opacity: 1;
    }
  }

  .profile-avatar {
    width: 100%;
    height: 100%;
  }

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    color: white;
    text-align: center;
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
  }

  .overlay-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .overlay-content-icons {
    margin-bottom: 5px;
  }
  .overlay-content svg {
    font-size: 20px;
    margin-bottom: 5px;
  }

  .overlay-content div {
    font-size: 12px;
    font-weight: 400;
    padding: 2px;
  }
`;
