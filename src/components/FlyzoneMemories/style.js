import Styled from "styled-components";
const FlyzoneMemoriesWrpper = Styled.div`
 .flyzone-memories{
  padding: 40px;
 }

 .memories-heading{
 width: 80%;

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

export default FlyzoneMemoriesWrpper;
