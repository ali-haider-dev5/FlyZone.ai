import Styled from "styled-components";
const OurPodcastWrpper = Styled.div`
    .our-podcast-main {
    background: linear-gradient(to right, #e4f0ff, #F2F7FE);
    padding: 2rem 1rem;
    }

    .our-podcast-main p {
    font-size: 16px;
    font-weight: 400;
    color:#535353;
    padding: 0 4rem;
    }

    .podcast-container {
  gap: 10px; 
  padding-inline: 2.5rem;
  align-items: stretch; 
}
  .podcast-page-container{
    gap: 10px; 
  align-items: stretch; 
  }

 


  .search-bar{
  border: 0.92px solid #0584FA;
  border-radius: 10.99px;
  width: 70%;
  margin-inline: auto;
  background-color: #ffffff;
  }
   .search-input{
  width: 95%;
  }

  .search-input input{
  border: 0px !important;
  border-radius :10.99px !important;
  }

  .form-control:focus {
  box-shadow: none !important;
}


  .border-search{
  border-left: 0.92px solid #0584FA;
  width: 5%;
  
  }

  .border-search button{
  border: 0px !important;
  background-color: transparent !important;
  
  }

.podcast-video {
  min-width: 70%;
  display: flex;
}
.podcast-sub-heading{
text-align: start;
width: 100%;
padding: 1rem 1.4rem;
}
.podcast-sub-heading span{
color: #0C3DF2

}

.podcast-para{
width: 70%;
text-align: center;
margin-inline:auto;

}

.podcast-video iframe {
  width: 100%;
  object-fit: cover;
  height: 100%;
  border-radius: 10.79px;
}

.comment-main {
  background-color: #FFFFFF;
  min-width: 30%;
  border-radius: 9.74px;
  height: 100%; /* NEW */
  display: flex; /* NEW */
  flex-direction: column; /* NEW: to let comments and input take vertical space */
}

.comment-page-main {
  background-color: #FFFFFF;
  width: 30%;
  border: 0.5px solid #E5E7EB;
  border-radius: 9.74px;
  height: 100%; /* NEW */
  display: flex; /* NEW */
  flex-direction: column; /* NEW: to let comments and input take vertical space */
}

    .comment-header{
    border-bottom: 1px solid #E4E4E7;}
    
    .comment-icon{
    width: 10%;
    }

    .comment-title-main{
      width:100%;
    padding-block: 10px;
    padding-inline:20px;
    text-align:start;

    .comment-title{
    font-size: 14px;
    font-weight: 500;
    
    }
    }
    .comment-paragraph{
    font-size: 12px;
    font-weight: 400;
    color: #111827;
    }

    .all-comments{
    height: 400px;
    overflow-y: auto;
    margin-block: 20px;
    margin-inline: 8px;
    }
    .single-comment {
    padding: 6px;
    .profile-name{
    font-size: 17.05px;
    font-weight: 500;
    }

  

    .comment-time{
    font-size: 14.61px;
    font-weight: 400;
    color: #B4BBC6;
    }

    .comment-text{
     font-size: 14.61px;
    font-weight: 400;
    color: #272727;
    padding-top: 10px;
    }
    }

    .single-comment img{
    width: 41px;
    height: 41px;
    border-radius: 50%;
    }

    .comment-text-field{
    border-radius: 6.77px;
    border:2px solid  #B4BBC680;
    padding: 10px;
    margin: 8px;
    }

    .comment-text-field textarea {
    font-size: 17.42px;
    font-weight: 400;
    color: #000000;
    border:none;
    outline:none;
    }

    .comment-banner{
    // background-color: #F8F8F8;
    border-radius: 4.84px;
    padding: 10px;
    }

      .comment-banner button{
       background-color: #0493FB;
      border-radius: 3.87px;
      font-size: 15.48px;
      font-weight: 500;
      border: none;
      padding: 10px;
      color: #ffffff;
      }

       .comment-banner button:hover{
      background-color:rgb(157, 158, 159);
      }

    .podcast-tiles{
    width: 100%;
    margin: 1rem 0rem 
    }

    .podcast-page-tiles{
    width:100%;
    margin: 0 3rem;
    }

    .tile{
    // width: 100%;
    height: 300px;
    padding-inline: 10px;
    }

    .tile-podcast{
      width: 100%;
    height: 300px;
    
    }

    .tile-podcast iframe{
      width: 100%;
    height: 100%;
    object-fit: cover;
  border-radius: 10.79px;
    }

    .tile  iframe{
    width: 100%;
    height: 100%;
    object-fit: cover;
  border-radius: 10.79px;

    }
   
@media (max-width: 1200px) {
 .podcast-video{
    width: 100%;
    height: 70vh;
    }

  .comment-main{
    width:100%;
    }
  .comment-page-main{
  width:100%;
  }

    .podcast-tiles{
    width: 90%;
    margin: 1rem 0rem 
    }

     .tile{
    width: 50%;
    padding-inline: 10px;}

    
}

@media (max-width: 768px) {

   .podcast-container{
    padding-inline: 1rem;
    }


    .podcast-tiles{
    width: 100%;
    }

    .podcast-sub-heading 
    {
    text-align:center;
}

     .tile{
    width: 100%;
    padding-block: 10px;}

    
}
    
`;

export default OurPodcastWrpper;
