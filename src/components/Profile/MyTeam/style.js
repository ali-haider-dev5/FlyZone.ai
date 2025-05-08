import styled from "styled-components";

export const MyTeamWrapper = styled.div`
  .team-banner {
    background-color: #ffffff;
    border: 1.04px solid #eaecf0;
    border-radius: 12.47px;
  }

  .team-main {
    background-color: #ffffff;
    border-radius:  10.99px 10.99px 0 0 ;
    padding: 20px;
  }
  .custom-table-responsive {
    border-radius: 0 0 10.99px 10.99px;
    border-top :  1px solid #e0e0e0;
    padding : 1rem;

  }
  .custom-table thead th {
  border-right: none;
}
  .team-headings {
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
    /* padding: 10px 20px; */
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
  padding: 12px 24px;
  font-size: 20px;
  font-weight: 600;
  color: #4285f4;
  background: #fff;
  border: 2px solid #4285f4;
  border-radius: 24px;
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
  border: 2px solid #4285f4;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
`;

export const ProfileSwitchItem = styled.li`
  padding: 8px 16px;
  font-size: 18px;
  color: #4285f4;
  cursor: pointer;
  &:hover {
    background: rgba(66, 133, 244, 0.1);
  }
`;
