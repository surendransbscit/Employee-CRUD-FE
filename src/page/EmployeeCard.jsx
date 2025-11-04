import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const EmployeeCard = ({
  employees,
  currentPage,
  totalPages,
  onPageChange,
  onEdit,
  onDelete,
  pageSize = 5,
}) => {
  return (
    <div>
      <div className="w-100 px-3" style={{marginTop:"40px"}}>
        <div className="row mb-2">
          {employees.map((emp) => (
            <div className="col-md-3 mb-3"  key={emp.id}>
              <div
                className="card shadow-sm"
                style={{
                  height: "214px",
                  borderRadius: "20px",
                  width: "300px",
                }}
              >
                {emp.image && (
                  <img
                    src={`https://surendrans.pythonanywhere.com${emp.image}`}
                    alt={emp.name}
                    width="80"
                    height="80"
                    className="rounded-circle mx-auto mt-3 d-block"
                  />
                )}
                <div className="card-body text-center p-3">
                  <h6 className="card-title">{emp.name}</h6>
                  <p className="card-text" style={{ fontSize: "0.9rem" }}>
                    {emp.email}
                  </p>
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
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="row mt-3">
          <div className="col-4 text-start">
            <button
              className="btn btn-primary"
              disabled={currentPage === 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              Previous
            </button>
          </div>
          <div className="col-4 text-center">
            Page {currentPage} of {totalPages}
          </div>
          <div className="col-4 text-end">
            <button
              className="btn btn-primary"
              disabled={currentPage === totalPages}
              onClick={() => onPageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
