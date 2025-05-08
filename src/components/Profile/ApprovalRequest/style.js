import styled from "styled-components";

export const ApprovalRequestWrapper = styled.div`
  .team-banner {
    background-color: #ffffff;
    border: 1.04px solid #eaecf0;
    border-radius: 12.47px;
  }

  .team-main {
    background-color: #ffffff;
    border-radius: 12.5px;
    padding-bottom: 40px;
  }
  .team-headings {
    border-bottom: 1px solid #eaecf0;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    .team-title {
      font-size: 26px;
      font-weight: 600;
      color: #1e1d1d;
    }
    .team-content {
      font-size: 16px;
      font-weight: 400;
      color: #949494;
    }
  }
  .teams-card {
    .team-card-heading {
      font-size: 18px;
      font-weight: 600;
      color: #1e1d1d;
      padding-bottom: 10px;
    }

    .teams-card-content {
      border-radius: 12px;
    }
  }

  .team-link {
    color: #346ef4;
    text-decoration: underline;
    cursor: pointer;
  }

  .team-empty {
    width: 40%;

    .team-img {
      width: 100%;
    }

    .team-card-text {
      font-weight: 400;
      font-size: 18px;
      color: #999999;
      padding-bottom: 10px;
      text-align: center;
    }
  }

  .see-tournaments {
    display: flex;
    justify-content: end;
    padding: 4px 4px 10px;
  }
  .see-tournaments button {
    border: 1px solid #0584fa;
    border-radius: 8px;
    background-color: #ffffff;
    padding: 10px 20px;
    color: #0584fa;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .see-tournaments button:hover {
    background-color: #0584fa;
    color: #ffffff;
    transform: scale(1.05);
  }
`;

export const ProfileSwitch = styled.div`
  position: relative;
  display: inline-block;
  margin-top: 16px;
`;

export const ProfileSwitchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 600;
  color: #4285f4;
  background: #fff;
  border: 1px solid #4285f4;
  border-radius: 8px;
  cursor: pointer;
`;

export const Arrow = styled.span`
  display: inline-block;
  margin-left: 8px;
  width: 8px;
  height: 8px;
  border-right: 2px solid #4285f4;
  border-bottom: 2px solid #4285f4;
  transform: rotate(45deg);
`;

export const ProfileSwitchMenu = styled.ul`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 100%;
  margin: 0;
  padding: 8px 0;
  list-style: none;
  background: #fff;
  border: 1px solid #4285f4;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
`;

export const ProfileSwitchItem = styled.li`
  padding: 6px 12px;
  font-size: 16px;
  color: #4285f4;
  cursor: pointer;
  text-align: center;
`;

export const RejectButton = styled.button`
  border: 1px solid #d0d5dd;
  color: #ff0000;
  background-color: #ffffff;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
`;

export const ApproveButton = styled.button`
  border: 1px solid #d0d5dd;
  color: #ffffff;
  background-color: #0771ef;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
`;

export const DataTab = styled.div`
  display: flex;
  position: relative;
  margin-right: 8px;
`;

export const DataImages = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #fff;
  position: relative;
  z-index: 10;
  margin-left: ${({ idx }) => (idx === 0 ? "0" : "-12px")};
`;

export const OverlayImage = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-image: url(${(props) => props.src});
  background-size: cover;
  background-position: center;
  border: 1px solid #fff;
  position: relative;
  z-index: 10;
  margin-left: -12px;
  display: flex;
  align-items: center;
  justify-content: center;

  &::before {
    content: "+${(props) => props.count}";
    position: absolute;
    inset: 0;
    background-color: #00000099;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 8px;
    font-weight: 500;
  }
`;

export const ModalImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 12px;
  height: 70vh;
  overflow: auto;
  padding: 0 6px;
`;

export const ModalImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 12px;
  grid-column: span 4;
`;

export const ModalClose = styled.div`
  display: flex;
  justify-content: end;
  padding: 6px 0;
  cursor: pointer;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 8px 0;
`;
