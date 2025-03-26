import React, { useState } from "react";
import { useTable, useSortBy } from "react-table";
import sortIcon from "../assets/images/sorting.png";
import "../assets/css/table.css";
import Button from "../components/Button/index";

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
                {headerGroup.headers
                  .filter((column) => column.id !== "profile_image")
                  .map((column, index) => (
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
              const { boat_name, captain_name, profile_image } = row.original;

              const tooltipText = (
                <div style={{ textAlign: "left" }}>
                  {profile_image && (
                    <div
                      style={{ marginBottom: "8px", textAlign: "center" }}
                    >
                      <img
                        src={profile_image}
                        alt="Profile"
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "50%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  )}
                  <div>
                    <div className="mb-2">
                      <strong>Boat Name:</strong> {boat_name}
                    </div>
                    <div className="mb-2">
                      <strong>Captain Name:</strong> {captain_name}
                    </div>
                  </div>
                </div>
              );

              return (
                <tr
                  key={rowIndex}
                  {...row.getRowProps()}
                  onClick={(e) => handleRowClick(e, row)}
                  // style={{ cursor: "pointer" }}
                  className="hover-td"
                >
                  {row.cells
                    .filter((cell) => cell.column.id !== "profile_image")
                    .map((cell, cellIndex) => {
                      const isTooltipCell = cellIndex < 3;

                      return (
                        <td
                          key={cellIndex}
                          {...cell.getCellProps()}
                          className={`align-middle ${
                            isTooltipCell ? "has-tooltip" : ""
                          }`}
                        >
                          {/* {isTooltipCell && (
                            <div className="tooltip-text">{tooltipText}</div>
                          )} */}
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
