import React, { useState } from "react";
import { useTable, useSortBy } from "react-table";
import sortIcon from "../assets/images/sorting.png";
import "../assets/css/table.css";

const Table = ({ columns, data, isEditable = false, isDeletable = false }) => {
  const [popoverRow, setPopoverRow] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data }, useSortBy);

  const handleRowClick = (event, row) => {
    setPopoverRow(row);
    setAnchorEl(event.currentTarget);
  };

  const closePopover = () => {
    setPopoverRow(null);
    setAnchorEl(null);
  };

  return (
    <div className="container position-relative">
      <div className="table-responsive">
        <table className="table custom-table text-center" {...getTableProps()}>
          <thead className="thead-dark">
            {headerGroups.map((headerGroup, index) => (
              <tr key={index} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column, index) => (
                  <th
                    key={index}
                    {...column.getHeaderProps(
                      column.id === "total_weight"
                        ? column.getSortByToggleProps()
                        : {}
                    )}
                    className="align-middle"
                  >
                    <div className="d-flex align-items-center justify-content-center">
                      {column.render("Header")}
                      {column.id === "total_weight" && (
                        <img
                          className="ms-2"
                          src={sortIcon}
                          alt={column.isSortedDesc ? "sort-desc" : "sort-asc"}
                        />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {rows.map((row, rowIndex) => {
              prepareRow(row);
              return (
                <tr
                  key={rowIndex}
                  {...row.getRowProps()}
                  onClick={(e) => handleRowClick(e, row)}
                  style={{ cursor: "pointer" }}
                  className="hover-td"
                >
                  {row.cells.map((cell, cellIndex) => {
                    const isTooltipCell = cellIndex < 2;
                    const tooltipText = row.cells
                      .slice(0, 2)
                      .map(
                        (tooltipCell) =>
                          `${tooltipCell.column.Header}: ${tooltipCell.value}`
                      )
                      .join(" | ");

                    return (
                      <td
                        key={cellIndex}
                        {...cell.getCellProps()}
                        className={`align-middle ${
                          isTooltipCell ? "has-tooltip" : ""
                        }`}
                      >
                        {isTooltipCell && (
                          <span className="tooltip-text">{tooltipText}</span>
                        )}
                        {cell.render("Cell")}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
