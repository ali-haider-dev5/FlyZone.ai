import styled from "styled-components";

export const TournamentsWrapper = styled.div`
  .tournament-main {
    background-color: #ffffff;
    border-radius: 12.5px;
    padding-bottom: 40px;
  }
  .tournament-headings {
    border-bottom: 1px solid #eaecf0;
    padding: 20px;

    .tournament-title {
      font-size: 26px;
      font-weight: 600;
      color: #1e1d1d;
    }
    .tournament-content {
      font-size: 16px;
      font-weight: 400;
      color: #949494;
    }
  }
  .tournaments-card {
    padding: 20px;

    .tournaments-card-content {
      background-color: #f7f7f7;
      border-radius: 12px;
      padding: 24px;
    }
  }

  .tournaments-card .tournament-card-heading {
    font-size: 18px;
    font-weight: 600;
    color: #1e1d1d;
    padding-bottom: 10px;
  }
`;
