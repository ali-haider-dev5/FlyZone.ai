import Styled from "styled-components";

export const BlogDetailMainPostsWrapper = Styled.div`
width:100%;
height: 530px;
margin: 8px 0px;

 
img{
width: 100%;
height: 100%;
object-fit: scale-down;
}

`;

export const ParagraphImgWrapper = Styled.div`
width:100%;
height: 280px;
margin: 8px 0px;


 
img{
width: 100%;
height: 100%;
object-fit: cover;
border-radius: 8px;
}

`;
export const BlogSidePostsWrapper = Styled.div`
width:30%;
display: flex;
flex-direction: column;
align-items:center;
gap: 10px;

 @media (max-width: 768px) {
    width: 100%;
  }
`;

export const BlogMainPostsWrapper = Styled.div`
background-color: #ffffff;
border: 0.75px solid #C1C1C1;
border-radius:12px;
width:60%;
display:flex;
flex-direction: column;
padding:10px;

 @media (max-width: 768px) {
    width: 100%;
  }


`;

export const HeadlineWrapper = Styled.div`
font-size: 24px;
font-weight: 600;
color: #101010;
padding: 10px;

`;

export const SideHeadlineWrapper = Styled.div`
font-size: 14px;
font-weight: 600;
color: #101010;

`;

export const WrittenWrapper = Styled.div`
font-size: 17px;
font-weight: 400;
color: #383838;
`;

export const ParagraphWrapper = Styled.div`
width: 70%;
font-size: 17px;
font-weight: 400;
color: #6E6E6E;
padding: 10px;
img{
  max-width:100%;
}

@media (max-width: 768px) {
    width: 100%;
  }
`;

export const ReadMoreWrapper = Styled.div`
  font-size: 18px;
  font-weight: 400;
  color: #101010;
  display: inline-block;
  position: relative;
  cursor: pointer;
  padding-top: 6px;
  transition: all 0.3s ease;


  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -3px; 
    width: 100%;
    height: 2px;
    background-color: #101010;
     transition: width 0.3s ease;
  width: 0;
  }

  &:hover::after {
  width: 100%;
}
`;
