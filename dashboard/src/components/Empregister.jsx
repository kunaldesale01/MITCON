import React, { useState } from "react";
import Select from "react-select";

function Empregister() {
  const [form, setForm] = useState({
    username: "",
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    designation: "",
    role: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Employee Data:", form);
  };

  /* ================= INPUT HOVER + FOCUS ================= */

  const handleFocus = (e) => {
    e.target.style.border = "1.5px solid rgba(33, 85, 87, 0.9)";
    e.target.style.boxShadow = "0 0 0 4px rgba(33, 85, 87, 0.15)";
  };

  const handleBlur = (e) => {
    e.target.style.border = "1.5px solid #ddd";
    e.target.style.boxShadow = "none";
  };

  const handleMouseEnter = (e) => {
    if (document.activeElement !== e.target) {
      e.target.style.border = "1.5px solid rgba(33, 85, 87, 0.9)";
    }
  };

  const handleMouseLeave = (e) => {
    if (document.activeElement !== e.target) {
      e.target.style.border = "1.5px solid #ddd";
    }
  };

  /* ================= SAVE BUTTON HOVER ================= */

  const handleSaveHover = (e) => {
    e.target.style.background = "rgba(33, 85, 87, 1)";
    e.target.style.boxShadow = "0 12px 28px rgba(33, 85, 87, 0.35)";
    e.target.style.transform = "translateY(-2px)";
  };

  const handleSaveLeave = (e) => {
    e.target.style.background = "rgba(33, 85, 87, 0.9)";
    e.target.style.boxShadow = "none";
    e.target.style.transform = "none";
  };

  /* ================= DROPDOWN OPTIONS ================= */

  const designationOptions = [
    { value: "site_engineer", label: "Site Engineer" },
    { value: "coordinator", label: "Coordinator" },
    { value: "team_lead", label: "Team Lead" },
    { value: "manager", label: "Manager" },
  ];

  const roleOptions = [
    { value: "admin", label: "Admin" },
    { value: "user", label: "User" },
    { value: "viewer", label: "Viewer" },
  ];

  /* ================= REACT-SELECT STYLES ================= */

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      minHeight: "50px",
      borderRadius: "10px",
      borderColor: state.isFocused
        ? "rgba(33, 85, 87, 0.9)"
        : "#ddd",
      boxShadow: state.isFocused
        ? "0 0 0 4px rgba(33, 85, 87, 0.15)"
        : "none",
      transition: "all 0.25s ease",
      "&:hover": {
        borderColor: "rgba(33, 85, 87, 0.9)",
      },
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "rgba(33, 85, 87, 0.9)"
        : state.isFocused
        ? "rgba(33, 85, 87, 0.1)"
        : "#fff",
      color: state.isSelected ? "#fff" : "#333",
      cursor: "pointer",
    }),
    menu: (base) => ({
      ...base,
      borderRadius: "12px",
      overflow: "hidden",
      zIndex: 20,
    }),
  };

  /* ================= STYLES ================= */

  const container = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f2f4f4",
  };

  const card = {
    width: "900px",
    background: "#fff",
    borderRadius: "16px",
    padding: "32px 40px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
  };

  const header = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  };

  const addBtn = {
    background: "#d4af37",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    fontWeight: "600",
    cursor: "pointer",
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px 24px",
  };

  const label = {
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "6px",
    color: "#2f3e3e",
  };

  const input = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "10px",
    border: "1.5px solid #ddd",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.25s ease",
    backgroundColor: "#fff",
  };

  const saveBtn = {
    marginTop: "30px",
    width: "240px",
    padding: "14px",
    background: "rgba(33, 85, 87, 0.9)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.25s ease",
  };

  return (
    <div style={container}>
      <form style={card} onSubmit={handleSubmit}>
        <div style={header}>
          <h2 style={{ fontWeight: 700 }}>Employee Information</h2>
          <button type="button" style={addBtn}>
            + Add Employee
          </button>
        </div>

        <div style={grid}>
          {[
            { label: "Username", name: "username" },
            { label: "Full Name", name: "fullName" },
            { label: "Phone Number", name: "phone" },
            { label: "Email", name: "email" },
          ].map((field) => (
            <div key={field.name}>
              <label style={label}>{field.label}</label>
              <input
                style={input}
                name={field.name}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            </div>
          ))}

          {[
            { label: "Password", name: "password" },
            { label: "Confirm Password", name: "confirmPassword" },
          ].map((field) => (
            <div key={field.name}>
              <label style={label}>{field.label}</label>
              <input
                style={input}
                type="password"
                name={field.name}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            </div>
          ))}

          <div>
            <label style={label}>Designation</label>
            <Select
              options={designationOptions}
              styles={selectStyles}
              placeholder="Select designation"
              onChange={(opt) =>
                setForm({ ...form, designation: opt.value })
              }
            />
          </div>

          <div>
            <label style={label}>Role</label>
            <Select
              options={roleOptions}
              styles={selectStyles}
              placeholder="Select role"
              onChange={(opt) =>
                setForm({ ...form, role: opt.value })
              }
            />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            type="submit"
            style={saveBtn}
            onMouseEnter={handleSaveHover}
            onMouseLeave={handleSaveLeave}
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default Empregister;
