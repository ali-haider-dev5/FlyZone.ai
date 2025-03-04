import React, { useState } from "react";
import Select from "react-select";
import styled from "styled-components";

// Styled component for custom styles
const StyledSelect = styled(Select)`
  .react-select__control {
    min-height: 42px !important; /* Increase the height of the select box */
    font-size: 16px;
    border-radius:6px;
  }

  .react-select__menu {
    font-size: 16px;
  }

  .react-select__option {
    padding: 15px !important; /* Increase the height of each option */
  }
`;

const App = ({options=[],onChange,value}) => {
  const [selectedOption, setSelectedOption] = useState(null);


  return (
    <>
    <label className="mb-2">Select</label>
    <StyledSelect
      classNamePrefix="react-select"
      value={value}
      onChange={onChange}
      options={options}
    />
    </>
  );
};

export default App;
