import InputWrapper from "./style";

export const InputField = ({
  label,
  type = "text",
  placeholder,
  children,
  extraProps = {},
  className = "",
}) => (
  <InputWrapper className={className}>
    <label>{label}</label>
    {children ? (
      <span className="d-flex gap-3 align-items-center">{children}</span>
    ) : (
      <input type={type} placeholder={placeholder} {...extraProps} />
    )}
  </InputWrapper>
);
