import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} from "../api/employeeSlice";
import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";
import EmployeeCard from "./EmployeeCard";
import { toast } from "react-toastify";
import { logout } from "../api/authSlice";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { list: employees, pagination, loading } = useSelector(
    (state) => state.employees
  );


  const [view, setView] = useState("table");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Delete Confirmation State
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const { username } = useSelector((state) => state.auth);

  // Fetch Employees
  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  // Confirm Delete
  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  // Handle Delete
  const handleDelete = async () => {
    try {
      await dispatch(deleteEmployee(deleteId)).unwrap();
      toast.success("Employee deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete employee. Please try again!");
    }
    setShowConfirm(false);
    setDeleteId(null);
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      toast.success("Logged out successfully!");
      window.location.href = "/";
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // Handle Save (Add / Edit)
  const handleSave = async (formData, id = null) => {
    try {
      if (id) {
        await dispatch(updateEmployee({ id, data: formData })).unwrap();
        toast.success("Employee updated successfully!");
      } else {
        await dispatch(createEmployee(formData)).unwrap();
        toast.success("Employee created successfully!");
      }
      setEditingEmployee(null);
      setShowForm(false);
    } catch (err) {
      toast.error("Something went wrong. Please try again!");
    }
  };

  // Handle Page Change
  const handlePageChange = (page) => {
    if (searchQuery.trim() !== "") {
      dispatch(searchEmployees(searchQuery));
    } else {
      dispatch(fetchEmployees(page));
    }
  };

  return (
    <div className="container-fluid py-4 row m-2">

      <div className="row">
        <div
          className="d-flex justify-content-between align-items-center"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            width: "100%",
            zIndex: 1000,
            padding: "10px 20px",
            
          }}
        >
          <h2 className="mb-0 mx-auto text-center">Employee Dashboard</h2>
          <div className="d-flex align-items-center gap-2" style={{ position: "absolute", right: "200px" }}>
            <span className="fw-bold">{username}</span>
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828490.png"
              alt="User"
              width="20"
              height="26"
              title="logout"
              onClick={handleLogout}
            />
          </div>
        </div>
      </div>


      <div className="d-flex justify-content-between align-items-center gap-2" >
        <div className="btn-group">
          <button
            onClick={() => setView("table")}
            className={`btn ${view === "table" ? "btn-primary" : "btn-outline-secondary"
              }`}
          >
            Table View
          </button>
          <button
            onClick={() => setView("card")}
            className={`btn ${view === "card" ? "btn-primary" : "btn-outline-secondary"
              }`}
          >
            Card View
          </button>
        </div>

        <div className="d-flex align-items-center gap-2">

          <div className="input-group" style={{ maxWidth: "250px" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className="btn btn-primary"
              onClick={() => handlePageChange(1)}
            >
              Search
            </button>
          </div>

          {/* Add Employee */}
          <button
            className="btn btn-success"
            onClick={() => {
              setEditingEmployee(null);
              setShowForm(true);
            }}
          >
            + Add Employee
          </button>
        </div>
      </div>

      {/* Employee Table or Card */}
      {view === "table" ? (
        <EmployeeTable
          employees={employees}
          currentPage={searchQuery ? 1 : pagination.current_page || 1}
          totalPages={searchQuery ? 1 : pagination.total_pages || 1}
          onPageChange={handlePageChange}
          onDelete={confirmDelete}
          onEdit={(emp) => {
            setEditingEmployee(emp);
            setShowForm(true);
          }}
          isLoading={loading}
        />
      ) : (
        <EmployeeCard
          employees={employees}
          currentPage={searchQuery ? 1 : pagination.current_page || 1}
          totalPages={searchQuery ? 1 : pagination.total_pages || 1}
          onPageChange={handlePageChange}
          onDelete={confirmDelete}
          onEdit={(emp) => {
            setEditingEmployee(emp);
            setShowForm(true);
          }}
          isLoading={loading}
        />
      )}

      {/* Create & Edit Modal */}
      {showForm && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingEmployee ? "Edit Employee" : "Add Employee"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowForm(false)}
                ></button>
              </div>
              <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                <EmployeeForm
                  onSave={handleSave}
                  editingEmployee={editingEmployee}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {showConfirm && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content text-center">
              <div className="modal-header border-0">
                <h5 className="modal-title">Confirm Delete</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowConfirm(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this employee?</p>
              </div>
              <div className="modal-footer border-0 justify-content-center">
                <button className="btn btn-danger" onClick={handleDelete}>
                  Yes
                </button>
                <button
                  className="btn btn-success"
                  onClick={() => setShowConfirm(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
