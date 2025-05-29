import styled from 'styled-components';
const InputWrapper = styled.div`
        margin-bottom: ${(props) =>
          props.marginBottom ? props.marginBottom : "16px"};
        width:100%;
        position: relative;
        label{
          font-size:14px;
          color:#403E3E;
          margin-bottom:4px;
        }
        input{
          font-size:12px;
          width:100%
        }
        textarea{
          resize:none;
          font-size:12px;
          color:#403E3E;
        }
        input::placeholder{
          font-size:12px;
        }

  `;

  export default InputWrapper;