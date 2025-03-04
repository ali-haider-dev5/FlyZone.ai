import React from "react";
import ButtonWrapper  from "./style";

const Index = (props) => {
  const {
    variant,
    type,
    className,
    text,
    disabled,
    onClick,
    marginBottom,
    width,
    startIcon,
    height
  } = props

  return (
    <ButtonWrapper
      onClick={onClick}
      variant={variant}
      type={type}
      className={className}
      disabled={disabled}
      width={width}
      height={height}
    >
    {startIcon &&  startIcon}
     {text && <span> {text}</span> }
    </ButtonWrapper>
  )
};

export default Index;
