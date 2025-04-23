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


    
`;

export default FlyzoneMemoriesWrpper;
