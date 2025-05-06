import Styled, { styled } from "styled-components";
export const FlyzoneMemoriesWrpper = Styled.div`
 .flyzone-memories{
  padding: 40px;
 }

 .memories-heading{
 width: 70%;
 cursor: pointer;

 p {
 color: #535353;
 font-weight: 400;
 font-size: 16px;
 }

 @media (max-width: 1024px) {
    width: 100%;
    text-align: center;
  
    }
 }
 .memories-dropdown-container{
 width:20%;
 padding: 6px;


 @media (max-width: 1024px) {
    width: 50%;
    margin: 0 auto;
    }
    @media (max-width: 480px) {
    width: 100%;
    margin: 0 auto;
    }
 }



  .post-content{
  width: 100%;
  padding-block: 10px;
  }

.memories-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); 
  gap: 20px;
  padding: 20px 0;
  width: 100%;
  justify-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr); 
  }

  @media (max-width: 600px) {
    grid-template-columns: repeat(1, 1fr); 
  }
}

.memories-card {
  border: 1px solid #e9e9e9;
  border-radius: 10px;
  overflow: hidden;
  width: 100%;
  max-width: 480px;
  height: 400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.memories-image {
  width: 100%;
  height: 350px;
  padding: 4px;
  overflow: hidden;
}

.memories-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}
    
`;

export const CommentWrpper = styled.div`
  height: 80vh;

  @media (max-width: 992px) {
    height: 100vh;
  }

  .comment-image {
    width: 60%;

    @media (max-width: 992px) {
      width: 100%;
    }
  }

  .comment-main {
    width: 40%;
    border-radius: 9.74px;
    display: flex;
    flex-direction: column;
    border: 2px solid #e5e7eb;
    overflow-y: auto;

    @media (max-width: 992px) {
      width: 100%;
    }
  }

  .comment-header {
    border-bottom: 1px solid #e4e4e7;
  }

  .comment-icon {
    width: 10%;
  }

  .comment-title-main {
    width: 100%;
    padding-block: 10px;
    padding-inline: 20px;
    text-align: start;

    .comment-title {
      font-size: 14px;
      font-weight: 500;
    }
  }
  .comment-paragraph {
    font-size: 12px;
    font-weight: 400;
    color: #111827;
  }

  .all-comments {
    height: 400px;
    overflow-y: auto;
    margin-block: 20px;
    margin-inline: 8px;
  }
  .single-comment {
    padding: 6px;
    .profile-name {
      font-size: 17.05px;
      font-weight: 500;
    }

    .comment-time {
      font-size: 14.61px;
      font-weight: 400;
      color: #b4bbc6;
    }

    .comment-text {
      font-size: 14.61px;
      font-weight: 400;
      color: #272727;
      padding-top: 10px;
    }
  }

  .single-comment img {
    width: 41px;
    height: 41px;
    border-radius: 50%;
  }

  .comment-text-field {
    border-radius: 6.77px;
    border: 2px solid #b4bbc680;
    padding: 10px;
    margin: 8px;
  }

  .comment-text-field textarea {
    font-size: 17.42px;
    font-weight: 400;
    color: #000000;
    border: none;
    outline: none;
  }

  .comment-banner {
    // background-color: #F8F8F8;
    border-radius: 4.84px;
    padding: 10px;
  }

  .comment-banner button {
    background-color: #0493fb !important;
    border-radius: 3.87px;
    font-size: 15.48px;
    font-weight: 500;
    border: none;
    padding: 10px;
    color: #ffffff;
  }

  .comment-banner button:hover {
    background-color: #bdbdbd;
  }
`;
