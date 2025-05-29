import Styled from "styled-components";
const AddBlogWrapper = Styled.div`
.caption{
  color:#949494;
  font-size:14px;
  font-weight:400;
}
.divider{
  background-color:#E5E5E5;
  margin:8px 0;
  height:1px;
  width:100%;
}
.add-blog-post{
  border:1px solid #EAECF0;
  border-radius:8px;
  padding:16px;
}
.upload-box {
    border: 1px dashed #2563EB;
    border-radius: 4px;
    font-size: 14px;
    background: #F9F9F9;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 20px;
    gap: 8px;
    height: 253px;
    max-height: 253px;
}
`
const  InputWrapper = Styled.div`
margin-bottom:24px;
label{
  font-size:16px;
  color:#403E3E;
  font-weight:500;
  margin-bottom:8px;  
}
input,textarea{
  background-color:#F9F9F9;
  border:none;
  padding:16px;
  border-radius:8px;
  min-height:42px;
  font-size:14px;
  resize:none;
}
img{
   max-width: 100%;
  height: auto;
  max-height: 400px; 
  display: block;
  margin: 0 auto;
  width: auto;
}
`
export {AddBlogWrapper,InputWrapper};