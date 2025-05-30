import React from "react";
import Select from "react-select";
import styled from "styled-components";
import { useId } from "react";

const StyledSelect = styled(Select)`
  .react-select__control {
    min-height: 42px !important;
    font-size: 14px;
    border-radius: 6px;
    ${(props) =>
      props.$disableWidth
        ? ""
        : `
      min-width: 100px;
    `}
  }

  .react-select__menu {
    font-size: 14px;
    z-index: 999;
  }

  .react-select__option {
    padding: 15px !important;
  }
`;

const App = ({
  options = [],
  onChange,
  value,
  label,
  loading,
  defaultValue,
  placeholder,
  isMulti,
  disableWidth,
  id,
}) => {
  const generatedId = useId();
  const selectId = id || generatedId;
  const labelId = `${selectId}-label`;

  return (
    <>
      {label && (
        <label id={labelId} htmlFor={selectId} className="mb-2">
          {label}
        </label>
      )}
      <StyledSelect
        inputId={selectId} //
        aria-labelledby={label ? labelId : undefined}
        aria-label={!label ? placeholder || "Dropdown" : undefined}
        classNamePrefix="react-select"
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        options={options}
        isLoading={loading}
        placeholder={placeholder}
        isMulti={isMulti}
        $disableWidth={disableWidth}
      />
    </>
  );
};

export default App;
