import { InputWrapper } from "../../pages/AdminPanel/Tournaments/AddEvent/style";

const InputField = ({
  label,
  type = "text",
  placeholder,
  value,
  children,
  className = "",
  extraProps = {},
}) => (
  <InputWrapper className={className}>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        value={value || ""}
        readOnly
        className={className}
        {...extraProps}
      />
    )}
  </InputWrapper>
);

export default InputField;
