import styled from "styled-components";

export const TeamMembersWrapper = styled.div`
  .add-member-main {
    margin-bottom: 14px;
  }

  .add-member-text {
    padding-top: 8px;
    font-size: 16px;
    font-weight: 500;
    color: #00000033;
    text-align: center;
  }

  .add-member-block {
    border: 1px dashed #0771ef;
    border-radius: 12px;
    padding: 10px;
    height: 100%;
  }

  .member-block {
    position: relative;
    border: 1px solid #0771ef;
    border-radius: 12px;
    padding: 10px;
    margin-bottom: 14px;

    .member-block-img {
      border: 1px solid #00000033;
      border-radius: 12px;
      padding: 10px;
    }
  }

  .member-img {
    height: 300px;
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 12px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background: rgba(255, 255, 255, 0.7);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 2;
      border-radius: 12px;

      .overlay-title {
        font-size: 24px;
        font-weight: 600;
        color: rgba(0, 0, 0, 0.7);
        text-align: center;
      }

      .overlay-status {
        margin-top: 4px;
        font-size: 24px;
        font-weight: 700;
        color: #836f1a;
      }
    }
  }
`;

export const MemberTextWrapper = styled.div`
  text-align: center;
  margin-top: 6px;
  font-weight: 500;
  font-size: 16px;

  .member-email {
    margin-top: 4px;
    font-size: 12px;
    font-weight: 500;
    color: #0584fa;
  }

  .member-role {
    margin-top: 2px;
    font-size: 12px;
    font-weight: 500;
  }
`;
