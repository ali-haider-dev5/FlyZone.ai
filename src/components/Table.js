import React, { useState } from "react";
import { useTable, useSortBy } from "react-table";
import { useNavigate } from "react-router-dom";
import Avatar from "react-avatar";
import sortIcon from "../assets/images/sorting.png";
import "../assets/css/table.css";

const Table = ({
  columns,
  data,
  isEditable = false,
  isDeletable = false,
  heightClassName,
  disableContainer,
  tableType = "OtherType",
}) => {
  const [popoverRow, setPopoverRow] = useState(null);

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data }, useSortBy);

  const navigate = useNavigate();

  const handleNavigate = (userData) => {
    navigate("/public/profile", { state: { user: userData } });
  };

  const handleRowClick = (event, rowIndex) => {
    event.stopPropagation();
    setPopoverRow((prev) => (prev === rowIndex ? null : rowIndex));
  };

  return (
    <div
      className={` p-0 bg-white ${
    ${!disableContainer ? "container-xxl" : ""}
        heightClassName ? heightClassName : "custom-table-responsive"
      }`}
    >
      <div className="table-responsive">
        <table className="table custom-table text-center" {...getTableProps()}>
          <thead className="thead-dark">
            {headerGroups.map((headerGroup) => {
              const { key, ...restHeaderGroupProps } =
                headerGroup.getHeaderGroupProps();
              return (
                <tr key={key} {...restHeaderGroupProps}>
                  {headerGroup.headers
                    .filter(
                      (c) => c.id !== "profile_image" && c.id !== "user_detail"
                    )
                    .map((column) => {
                      const headerProps = column.getHeaderProps(
                        column.id === "total_weight"
                          ? column.getSortByToggleProps()
                          : {}
                      );
                      const { key, ...rest } = headerProps;
                      return (
                        <th key={key} {...rest}>
                          {column.render("Header")}
                          {column.id === "total_weight" && (
                            <img
                              src={sortIcon}
                              alt="sort icon"
                              className="ms-2"
                              style={{ width: "10px", height: "10px" }}
                            />
                          )}
                        </th>
                      );
                    })}
                </tr>
              );
            })}
          </thead>

          <tbody {...getTableBodyProps()}>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={headerGroups[0]?.headers.length || 1}
                  className="text-center py-3"
                >
                  No Data Found
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => {
                prepareRow(row);
                const { boat_name, captain_name, profile_image } = row.original;

                const tooltip = (
                  <div className="d-flex gap-2 align-items-stretch">
                    <Avatar
                      size="89"
                      name={profile_image}
                      src={profile_image}
                      round={false}
                      className="rounded rounded-1 flex-shrink-0"
                      style={{ height: "100%" }}
                    />
                    <div className="d-flex flex-column justify-content-between">
                      <div>
                        <div className="mb-1">
                          <span className="fw-semibold">Boat Name:</span>{" "}
                          {boat_name}
                        </div>
                        <hr className="m-0 p-0" />
                        <div className="mt-2 mb-2">
                          <span className="fw-semibold">Captain Name:</span>{" "}
                          {captain_name}
                        </div>
                        <hr className="m-0" />
                        <button
                          className="view-detail mt-2"
                          onClick={() => handleNavigate(row.original)}
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                );

                const { key: rowKey, ...rowProps } = row.getRowProps();

                return (
                  <tr
                    key={rowKey}
                    {...rowProps}
                    onClick={(e) => handleRowClick(e, rowIndex)}
                    className="position-relative"
                    style={{ cursor: "pointer" }}
                  >
                    {row.cells
                      .filter(
                        (cell) =>
                          cell.column.id !== "profile_image" &&
                          cell.column.id !== "user_detail"
                      )
                      .map((cell, cellIndex) => {
                        const { key: cellKey, ...cellProps } =
                          cell.getCellProps();
                        return (
                          <td
                            key={cellKey}
                            {...cellProps}
                            className="position-relative align-middle p-3"
                          >
                            {cell.render("Cell")}
                            {popoverRow === rowIndex &&
                              cellIndex === 0 &&
                              tableType === "OtherType" && (
                                <div className="tooltip-text">{tooltip}</div>
                              )}
                          </td>
                        );
                      })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
