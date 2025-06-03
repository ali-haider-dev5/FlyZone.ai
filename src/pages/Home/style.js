import styled from "styled-components";
import { Link } from "react-router-dom";

export const HeroSection = styled(Link)`
  position: relative;
  color: white;
  display: flex;
  align-items: flex-end;
  border-radius: 12px;
  width: 70%;

  &:visited,
  &:active,
  &:focus {
    color: white;
    text-decoration: none;
  }

  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    border-radius: 12px;
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const OverlayContent = styled.div`
  width: 100%;
  border-radius: 8px;
  position: absolute;
  padding-inline: 4px;
  bottom: 0;
  left: 0;
  padding: 2rem;
  background: linear-gradient(to top, rgba(0, 0, 0, 1), transparent);
  h1 {
    font-size: 32px;
    font-weight: 700;
    margin: 0;
  }
  p {
    margin-top: 0.5rem;
    font-size: 12px;
    font-weight: 500;
    color: #bababa;
  }
`;

export const HeroSub = styled.div`
  width: 30%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const HeroCards = styled.div`
  padding-inline: 4px;
  display: flex;
  flex-direction: column;

  .banner-img {
    width: 100%;
    height: 160px;
    object-fit: cover;
    border-radius: 8px;
  }

  p {
    font-size: 12px;
  }
`;

export const HeroCardLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  width: 100%;

  &:visited,
  &:active,
  &:focus {
    color: inherit;
    text-decoration: none;
  }
`;
