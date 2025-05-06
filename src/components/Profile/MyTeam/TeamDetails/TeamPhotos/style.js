import styled from "styled-components";

export const TeamPhotosWrapper = styled.div`
  .add-media-main {
    margin-bottom: 14px;
  }

  .media-text {
    padding-top: 8px;
    font-size: 16px;
    font-weight: 500;
    color: #00000033;
    text-align: center;
  }

  .add-media-block {
    border: 1px dashed #000000;
    border-radius: 12px;
    padding: 10px;
    height: 100%;

    .media-block-img {
      border: 1.25px solid #00000033;
      width: 100px;
      height: 100px;
      border-radius: 6px;
      padding: 4px;
    }
  }

  .media-block {
    position: relative;
    border-radius: 12px;
    margin-bottom: 14px;
  }

  .media-img {
    height: 200px;
    border-radius: 12px;
    overflow: hidden;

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
