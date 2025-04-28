import styled from "styled-components";

export const PageWrapper = styled.div`
  background-color: #f7f8fc;
`;

export const TabButton = styled.button`
  background: ${({ isActive }) => (isActive ? "#0584FA" : "#ffffff")};
  color: ${({ isActive }) => (isActive ? "#fff" : "#0584FA")};
  border: none;
  padding: 10px 15px;
  text-align: left;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  position: sticky;
  top: 30px;
`;

export const LayoutWrapper = styled.div`
  display: flex;
  margin-top: 130px;
  height: calc(100vh - 80px);
  background-color: #f7f8fc;
  overflow-y: auto;
`;

export const CollapseButton = styled.button`
  display: none;
  position: fixed;
  top: 1rem;
  left: 1rem;
  background: transparent;
  border: none;
  z-index: 1000;
  color: #0584FA;

  @media (max-width: 768px) {
    display: block;
    top: 9rem;
    left: 2rem;
  }
`;

export const CloseButton = styled.button`
  display: block;
  position: absolute;
  top: 2rem;
  right: 1rem;
  background: transparent;
  border: none;
  z-index: 1001;
`;

export const SidebarWrapper = styled.div`
  width: 20%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;

  @media (min-width: 769px) {
    position: relative;
    left: 0;
    transition: none;
  }

  /* tablet/mobile: slide in/out */
  @media (max-width: 768px) {
    position: fixed;
    top: 110px;
    left: -100%;
    height: 100%;
    width: 70%;
    max-width: 300px;
    background-color: #fff;
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
    transition: left 0.4s ease;
    padding-top: 4rem;
    z-index: 10;
    &.open {
      left: 0;
    }
  }
`;

// export const SidebarWrapper = styled.div`
//   width: 20%;
//   padding: 20px;
//   height: 100%;
//   display: flex;
//   flex-direction: column;
//   gap: 15px;
//   align-self: flex-start;
// `;

export const ContentArea = styled.div`
  flex-grow: 1;
  padding: 30px;
  background-color: #f7f8fc;
  overflow: hidden;
  width: calc(vw-20%);
  overflow-y: auto;
`;
