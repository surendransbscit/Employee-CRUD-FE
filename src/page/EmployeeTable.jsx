import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const EmployeeTable = ({
  employees,
  currentPage,
  totalPages,
  onPageChange,
  onEdit,
  onDelete,
  pageSize = 8,
}) => {
  return (
    <div className="w-100 px-3" style={{ marginTop: "10px" }}>
      <table className="table table-striped table-bordered text-center mb-0">
        <thead className="table-dark">
          <tr>
            <th>Index</th>
            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp, index) => (
              <tr key={emp.id}>
                <td>{(currentPage - 1) * pageSize + index + 1}</td>
                <td>
                  <img
                    src={`https://surendrans.pythonanywhere.com${emp.image}`}
                    alt={emp.name}
                    width="35"
                    height="35"
                    className="rounded-circle"
                  />
                </td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => onEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center text-muted">
                No Employees Found
              </td>
            </tr>
          )}
        </tbody>

        {/* Pagination INSIDE table bottom border */}
        <tfoot>
          <tr>
            <td colSpan="5" className="p-2">
              <div className="d-flex justify-content-between align-items-center">
                <button
                  className="btn btn-sm btn-primary"
                  disabled={currentPage === 1}
                  onClick={() => onPageChange(currentPage - 1)}
                >
                  Previous
                </button>
                <small className="fw-bold">
                  Page {currentPage} of {totalPages}
                </small>
                <button
                  className="btn btn-sm btn-primary"
                  disabled={currentPage === totalPages}
                  onClick={() => onPageChange(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default EmployeeTable;
