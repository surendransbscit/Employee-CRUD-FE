import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const EmployeeForm = ({ onSave, editingEmployee }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (editingEmployee) {
      setName(editingEmployee.name);
      setEmail(editingEmployee.email);
      setImage(null);
    } else {
      setName("");
      setEmail("");
      setImage(null);
    }
  }, [editingEmployee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    if (image) formData.append("image", image);

    onSave(formData, editingEmployee?.id);

    setName("");
    setEmail("");
    setImage(null);
    e.target.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow mb-4"
    >
      <h2 className="h5 mb-3">
        {editingEmployee ? "Edit Employee" : "Add Employee"}
      </h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="form-control mb-3 bg-white text-dark"
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="form-control mb-3 bg-white text-dark"
        required
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        className="form-control mb-3 bg-white text-dark"
      />

      <button
        type="submit"
        className="btn btn-primary w-100"
      >
        {editingEmployee ? "Update" : "Create"}
      </button>
    </form>
  );
};

export default EmployeeForm;
