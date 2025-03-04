import React from "react";

const Table = ({ columns, data, renderRow, loading }) => {
    return (
        <div className="table-responsive">
            <table className="table m-0">
                <thead>
                    <tr>
                        {columns.map((header, index) => (
                            <th key={index} scope="col">{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={columns.length} className="text-center p-4">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </td>
                        </tr>
                    ) : data?.length > 0 ? (
                        data.map((record, index) => renderRow(record, index))
                    ) : (
                        <tr>
                            
                            <td colSpan={columns.length} className="text-center p-4">
                            <strong>No Data Found</strong>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
