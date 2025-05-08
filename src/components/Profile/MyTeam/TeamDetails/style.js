import styled from "styled-components";

export const TeamDetailsWrapper = styled.div`
  padding: 20px;
  border-radius: 12px;
  background-color: #ffffff;

  .team-details-main {
    position: relative;
  }

  .team-details-categories {
    padding: 12px 0px;
    margin-top: 40px;

    .team-details-heading {
      font-size: 24px;
      font-weight: 600;
    }

    .team-details-content {
      font-size: 16px;
      font-weight: 400;
      color: #474747;
    }
  }
`;

export const Banner = styled.div`
  position: relative;
  width: 100%;
  height: 300px;
  background: url(${(props) => props.src}) center/cover no-repeat;
  border-radius: 12px;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: #00000099;
    border-radius: 12px;
  }
`;

export const LogoWrapper = styled.div`
  position: absolute;
  bottom: -28px;
  left: 32px;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background: #fff;
  overflow: hidden;
  z-index: 2;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const Content = styled.div`
  position: absolute;
  bottom: -16px;
  left: calc(32px + 165px + 24px);
  transform: translateY(-50%);
  color: #fff;
  z-index: 2;

  h1 {
    margin: 0;
    font-size: 32px;
    font-weight: 600;
  }

  p {
    margin: 4px 0 0;
    font-size: 18px;
    font-weight: 400;
  }
`;

export const BackButton = styled.button`
  position: absolute;
  top: 23px;
  left: 23px;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 3;
`;

export const TeamDetailsTabsWrapper = styled.div`
  .team-details-tabs-main {
    margin-top: 20px;
  }
  .team-details-header {
    border: 1px solid #d0d5dd;
    border-radius: 6px;
    
  }

  .team-details-header .nav-link {
  text-align: center;
  width: 100%;
  color: #8F9099;
}

  .nav-item {
    width: 50%;
    @media (max-width: 576px) {
      width: 100%;
    }
  }
  .nav-link {
    color: #344054 !important;
  }
  .nav-link.active {
    width: 100%;
    color: #ffffff !important;
  }

  .nav-link.tab {
    width: 100%;
    height: 100%;
  }
`;
