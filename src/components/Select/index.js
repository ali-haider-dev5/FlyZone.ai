import React, { useState } from "react";
import Select from "react-select";
import styled from "styled-components";

// Styled component for custom styles
const StyledSelect = styled(Select)`
  .react-select__control {
    min-height: 42px !important; /* Increase the height of the select box */
    font-size: 14px;
    border-radius:6px;
    max-width:200px
  }

  .react-select__menu {
    font-size: 14px;
  }

  .react-select__option {
    padding: 15px !important; /* Increase the height of each option */
  }
`;

const App = ({options=[],onChange,value,label,loading}) => {
  const [selectedOption, setSelectedOption] = useState(null);


  return (
    <>
  {label && <label className="mb-2">{label}</label> }
    <StyledSelect
      classNamePrefix="react-select"
      value={value}
      onChange={onChange}
      options={options}
      isLoading={loading}
    />
    </>
  );
};

export default App;
