import Styled from "styled-components";
import { Link } from "react-router-dom";

export const BlogMainPostsWrapper = Styled.div`
background-color: #ffffff;
border: 0.75px solid #C1C1C1;
border-radius:12px;
width:70%;
display:flex;
flex-direction: column;
padding:10px;
cursor:pointer;
max-height: 632px;
overflow: auto;

 @media (max-width: 768px) {
    width: 100%;
  }

`;

export const BlogSidePostsWrapper = Styled.div`
width:30%;
display: flex;
flex-direction: column;
align-items:center;
justify-content:space-between;
gap: 4px;

 @media (max-width: 768px) {
    width: 100%;
  }
`;

export const CategoryWrapper = Styled.div`
border-radius:100px;
background-color:${(props) => props.bg || "#FF6A00"};
color: #ffffff;
text-align:center;
    padding: 4px 16px;
    font-size: 12px;
`;

export const BlogPostSideCardWrapper = Styled.div`
background-color: #ffffff;
border: 0.75px solid #C1C1C1;
border-radius:12px;
display:flex;
flex-direction: column;
justify-content:center;
padding:10px;
width: 100%;
cursor:pointer;
 @media (max-width: 1020px) {
    width: 100%;
  }
`;

export const MainImageWrapper = Styled.div`
width:100%;
height: 400px;
margin: 8px 0px;

 
img{
width: 100%;
height: 100%;
object-fit: cover;
border-radius: 8px;
}
`;
export const SideImageWrapper = Styled.div`
width:100%;
height: 170px;
margin: 8px 0px;

 
img{
width: 100%;
height: 100%;
object-fit: cover;
border-radius: 8px;
}
`;

export const HeadlineWrapper = Styled.div`
font-size: 14px;
font-weight: 600;
color: #101010;
   display: -webkit-box;
   -webkit-line-clamp:1;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

  export const ParagraphWrapper = Styled.div`
  overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: block;
    max-width: 100%;
    color: #000; /* optional styling */
    font-size: 10px;
    display: -webkit-box;
   -webkit-line-clamp: ${(props) => props.lineClamp || 1};
  -webkit-box-orient: vertical;
  overflow: hidden;
  img{
    max-width:100%;
    width: 100%;
    height: 200px;
    object-fit: contain;
  }
`;

export const ProfileWrapper = Styled.div`
display: flex;
flex-direction:row;
align-items:center;
padding-block: 8px;

.profile-name{
font-size: 10px;
font-weight: 600;
color: #101010;
}

.date{
font-size: 8px;
font-weight: 400;
color: #101010;
}

`;

export const GridWrapper = Styled.div`
  .row > [class*='col'] {
    padding-right: 0 !important;
  }
`;

export const StyledLink = Styled(Link)`
  text-decoration: none;
  color: #101010;
  font-weight: 600;

  &:hover {
   color:${(props) => props.bg || "#FF6A00"};
  }
`;
export const DeleteIcon= Styled.div`
    background-color:#cc000029;
    width:32px;
    height: 32px;
    border-radius:50px;
    display: flex;
    align-items:center;
    justify-content:center;
    cursor: pointer;
    svg{
      color:#c00;

    }
  `;
  export const EditIcon= Styled.div`
    background-color:#007bff40;
    width:32px;
    height: 32px;
    border-radius:50px;
    display: flex;
    align-items:center;
    justify-content:center;
    cursor: pointer;
    svg{
      color:#007bff;

    }
  `;
  
