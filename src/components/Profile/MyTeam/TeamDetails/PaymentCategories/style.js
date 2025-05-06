import styled from "styled-components";

export const PaymentWrapper = styled.div`
  width: 100%;
  padding: 24px 30px;
  box-sizing: border-box;
`;

export const Title = styled.h2`
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 600;
  color: #1e1d1d;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 8px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 8px;
`;

export const THead = styled.thead``;
export const TBody = styled.tbody``;

export const Tr = styled.tr`
  border-bottom: 1px solid #e5e5e5;

  &.separator {
    td {
      border: none !important;
    }
  }

  &.subtotal {
    border-top: none;
  }

  &.total td {
    border-top: 1px solid #e5e5e5;
    font-weight: 600;
    font-size: 18px;
    color: #000;
  }
`;

export const Th = styled.th`
  text-align: ${({ align }) => align || "left"};
  padding: 12px 0;
  font-weight: 600;
  font-size: 14px;
  color: #6b6b6b;
`;

export const Td = styled.td`
  text-align: ${({ align }) => align || "left"};
  padding: 12px 0;
  font-size: 14px;
  color: #6b6b6b;
`;

export const Amount = styled.span`
  color: ${({ positive }) => (positive ? "#28a745" : "#ff4d4f")};
  font-weight: 600;
`;
