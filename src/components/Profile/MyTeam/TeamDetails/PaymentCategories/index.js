import React from "react";
import {
  PaymentWrapper,
  Title,
  Table,
  THead,
  TBody,
  Tr,
  Th,
  Td,
  Amount,
  FeatureButton,
} from "./style";

export default function PaymentSummary({
  items = [
    { label: "BASE ENTRY (Includes 4 Angler)", amount: 1000 },
    { label: "OVERALL BILLFISH RELEASE POINTS JACKPOT", amount: 1000 },
    { label: "Boat on Charter ( FLYZ 20000 )", amount: 1000 },
  ],
  taxRate = 0.18,
  onAddFeatures = () => {},
}) {
  const subtotal = items.reduce((sum, i) => sum + i.amount, 0);
  const taxableValue = subtotal; // adjust if different
  const taxAmount = Math.round(taxableValue * taxRate);
  const total = subtotal + taxAmount;

  return (
    <PaymentWrapper>
      <Title>Tournament Payments</Title>

      <Table>
        <THead>
          <Tr>
            <Th>No.</Th>
            <Th>OPTIONALS</Th>
            <Th align="right">AMOUNT</Th>
          </Tr>
        </THead>
        <TBody>
          {items.map((it, idx) => (
            <Tr key={idx}>
              <Td>{String(idx + 1).padStart(2, "0")}</Td>
              <Td>{it.label}</Td>
              <Td align="right">
                <Amount negative>${it.amount.toLocaleString()}</Amount>
              </Td>
            </Tr>
          ))}

          <Tr className="separator" />

          <Tr className="subtotal">
            <Td colSpan={2}>SUBTOTAL</Td>
            <Td align="right">
              <Amount negative>${subtotal.toLocaleString()}</Amount>
            </Td>
          </Tr>
          <Tr>
            <Td colSpan={2}>TAXABLE VALUE</Td>
            <Td align="right">
              <Amount negative>${taxableValue.toLocaleString()}</Amount>
            </Td>
          </Tr>
          <Tr>
            <Td colSpan={2}>IGST @ {taxRate * 100}%</Td>
            <Td align="right">
              <Amount negative>${taxAmount.toLocaleString()}</Amount>
            </Td>
          </Tr>

          <Tr className="total">
            <Td colSpan={2}>Total</Td>
            <Td align="right">
              <Amount positive>${total.toLocaleString()}</Amount>
            </Td>
          </Tr>
        </TBody>
      </Table>
    </PaymentWrapper>
  );
}
