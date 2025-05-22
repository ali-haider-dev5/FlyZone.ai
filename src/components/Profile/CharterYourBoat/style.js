import styled from "styled-components";

export const CharterYourBoatWrapper = styled.div`
  .charter-your-boat-banner {
    background-color: #ffffff;
    border: 1.04px solid #eaecf0;
    border-radius: 12.47px;
  }

  .charter-your-boat-headings {
    border-bottom: 1px solid #eaecf0;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    .charter-your-boat-title {
      font-size: 26px;
      font-weight: 600;
      color: #1e1d1d;
    }

    .charter-your-boat-content {
      font-size: 16px;
      font-weight: 400;
      color: #949494;
    }
  }

  .charter-your-boats-card {
    display: flex;
    flex-direction: column;
    justify-content: center;

    .charter-your-boats-card-content {
      border-radius: 12px;

      .charter-your-boat-empty {
        width: 40%;
        margin: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        .charter-your-boat-img {
          width: 100%;
        }

        .charter-your-boat-card-text {
          font-weight: 400;
          font-size: 18px;
          color: #999999;
          padding-bottom: 10px;
          text-align: center;
        }

        .see-boats {
          display: flex;
          justify-content: end;
          padding: 4px 4px 10px;

          button {
            border: 1px solid #0584fa;
            border-radius: 8px;
            background-color: #ffffff;
            padding: 10px 20px;
            color: #0584fa;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-bottom: 20px;

            &:hover {
              background-color: #0584fa;
              color: #ffffff;
              transform: scale(1.05);
            }
          }
        }
      }
    }
  }

  .charter-your-boat-card {
    padding: 20px;

    .charter-your-boat-heading {
      font-size: 18px;
      font-weight: 600;
      color: #1e1d1d;
      padding-bottom: 10px;
    }
  }

  .charter-your-boat-sub-card {
    border-radius: 12px;
    border: 1px solid #0771ef;
    padding: 16px;
    background-color: #ffffff;
  }

  .charter-your-boat-img-card {
    border-radius: 12px;
    overflow: hidden;

    img {
      width: 250px;
      height: 200px;
      object-fit: cover;
      border-radius: 12px;
      display: block;
    }
    @media (max-width: 700px) {
      img {
        width: 100%;
        height: 150px;
        object-fit: cover;
      }
    }
  }

  .charter-your-boat-name {
    width: 100%;
    margin-top: 10px;
    font-size: 14px;
    font-weight: 500;
  }

  .charter-your-boat-row {
    padding: 4px;
    border-bottom: 1px solid #f7f7f7;
  }
  .charter-your-boat-date {
    font-size: 14px;
    font-weight: 400;
    color: #403e3e;
  }

  .charter-your-boat-details {
    padding: 8px;
    color: white;
    border: 0.5px solid #0584fa;
    cursor: pointer;
    border-radius: 12px;

  }

  .boat-btn {
    border-radius: 12px;
    padding: 8px;
    border: 0.5px solid #0584fa;
    cursor: pointer;
    color: white;
    background: linear-gradient(180deg, #0771ef 0%, #15aafc 100%);
  }
  .check-bg-color {
    background-color: rgb(249, 249, 249);
    padding: 1rem;
    margin-block: 1rem;
    margin-inline: 5px;

    border-radius: 5px;
  }

  .charter-your-boat-banner {
    background-color: #ffffff;
    border: 1.04px solid #eaecf0;
    border-radius: 12.47px;
  }

  .charter-your-boat-headings {
    border-bottom: 1px solid #eaecf0;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    .charter-your-boat-title {
      font-size: 26px;
      font-weight: 600;
      color: #1e1d1d;
    }

    .charter-your-boat-content {
      font-size: 16px;
      font-weight: 400;
      color: #949494;
    }
  }

  .charter-your-boats-card {
    display: flex;
    flex-direction: column;
    justify-content: center;

    .charter-your-boats-card-content {
      border-radius: 12px;

      .charter-your-boat-empty {
        width: 40%;
        margin: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        .charter-your-boat-img {
          width: 100%;
        }

        .charter-your-boat-card-text {
          font-weight: 400;
          font-size: 18px;
          color: #999999;
          padding-bottom: 10px;
          text-align: center;
        }

        .see-boats {
          display: flex;
          justify-content: end;
          padding: 4px 4px 10px;

          button {
            border: 1px solid #0584fa;
            border-radius: 8px;
            background-color: #ffffff;
            padding: 10px 20px;
            color: #0584fa;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-bottom: 20px;

            &:hover {
              background-color: #0584fa;
              color: #ffffff;
              transform: scale(1.05);
            }
          }
        }
      }
    }
  }

  .charter-your-boat-card {
    padding: 20px;

    .charter-your-boat-heading {
      font-size: 18px;
      font-weight: 600;
      color: #1e1d1d;
      padding-bottom: 10px;
    }
  }

  .charter-your-boat-container {
    background-color: #f7f7f7;
    border-radius: 12px;
    padding: 1rem;
    margin-left: 0rem;
  }

  .charter-your-boat-sub-card {
    border-radius: 12px;
    border: 1px solid #0771ef;
    padding: 16px;
    background-color: #ffffff;
  }

  .charter-your-boat-name {
    width: 100%;
    margin-top: 10px;
    font-size: 14px;
    font-weight: 500;
  }

  .charter-your-boat-row {
    padding: 4px;
    border-bottom: 1px solid #f7f7f7;
  }
  .charter-your-boat-date {
    font-size: 14px;
    font-weight: 400;
    color: #403e3e;
  }

  .charter-your-boat-details {
    font-size: 15px;
    font-weight: 500;
    color: #0584fa;
    text-align: center;
    padding-top: 8px;
  }
  .check-bg-color {
    background-color: rgb(249, 249, 249);
    padding: 1rem;
    margin-block: 1rem;
    margin-inline: 5px;

    border-radius: 5px;
  }
  .see-boats {
    display: flex;
    justify-content: end;
    padding: 4px 4px 10px;
  }
  .see-boats button {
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

  .see-boats button:hover {
    background-color: #0584fa;
    color: #ffffff;
    transform: scale(1.05);
  }
`;
