import { useState } from "react";
import { Link } from "react-router-dom";

export default function Registration() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    matric: "",
    department: "",
    gradYear: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    let err = {};
    if (!form.firstName) err.firstName = "Required";
    if (!form.email.includes("@")) err.email = "Invalid email";
    if (form.password.length < 6) err.password = "Min 6 characters";
    if (form.password !== form.confirmPassword)
      err.confirmPassword = "Passwords don't match";
    if (!agreed) err.terms = "Accept terms";

    setErrors(err);
    if (Object.keys(err).length === 0) alert("Registered! Check email for OTP");
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fa",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <section
        style={{
          background: "#1a73e8",
          color: "white",
          textAlign: "center",
          padding: "50px 20px",
        }}
      >
        <h1 style={{ fontSize: "36px", margin: 0 }}>Alumni Registration</h1>
        <p>Join our alumni network and stay connected</p>
      </section>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "700px",
          margin: "40px auto",
          background: "white",
          padding: "35px",
          borderRadius: "10px",
        }}
      >
        <h3>Personal Info</h3>
        <div style={gridStyle}>
          <input
            name="firstName"
            placeholder="First Name *"
            value={form.firstName}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email *"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>
        {errors.firstName && <span style={errorStyle}>{errors.firstName}</span>}
        {errors.email && <span style={errorStyle}>{errors.email}</span>}

        <h3 style={{ marginTop: "25px" }}>Academic Info</h3>
        <div style={gridStyle}>
          <input
            name="matric"
            placeholder="Matric/Student ID"
            value={form.matric}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            name="gradYear"
            type="number"
            placeholder="Graduation Year"
            value={form.gradYear}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <h3 style={{ marginTop: "25px" }}>Account Info</h3>
        <div style={gridStyle}>
          <input
            name="password"
            type="password"
            placeholder="Password *"
            value={form.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password *"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>
        {errors.password && <span style={errorStyle}>{errors.password}</span>}
        {errors.confirmPassword && (
          <span style={errorStyle}>{errors.confirmPassword}</span>
        )}

        {/* Verification */}
        <div style={{ marginTop: "25px" }}>
          <input
            placeholder="Enter OTP"
            style={{ ...inputStyle, maxWidth: "250px" }}
          />

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "15px",
            }}
          >
            <input
              required
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            I agree to Terms & Conditions required
          </label>
          {errors.terms && <span style={errorStyle}>{errors.terms}</span>}
        </div>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "25px",
            flexWrap: "wrap",
          }}
        >
          <button type="submit" style={btnPrimary}>
            Register
          </button>
          <button
            type="button"
            onClick={() =>
              setForm({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                matric: "",
                department: "",
                gradYear: "",
                password: "",
                confirmPassword: "",
              })
            }
            style={btnSecondary}
          >
            Reset
          </button>
          <Link to="/login">
            <button type="button" style={btnOutline}>
              Login
            </button>
          </Link>
        </div>

        {/* Support */}
        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
            paddingTop: "20px",
            borderTop: "1px solid #eee",
          }}
        >
          <p>
            Need help?{" "}
            <a href="mailto:support@school.edu">support@school.edu</a>
          </p>
        </div>
      </form>
    </div>
  );
}

// Styles
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "12px",
};
const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #ddd",
  borderRadius: "5px",
  boxSizing: "border-box",
};
const errorStyle = {
  color: "red",
  fontSize: "12px",
  display: "block",
  marginTop: "5px",
};
const btnPrimary = {
  padding: "12px 25px",
  background: "#1a73e8",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  flex: 1,
};
const btnSecondary = {
  padding: "12px 25px",
  background: "#6c757d",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  flex: 1,
};
const btnOutline = {
  padding: "12px 25px",
  background: "transparent",
  border: "1px solid #1a73e8",
  color: "#1a73e8",
  borderRadius: "5px",
  cursor: "pointer",
  flex: 1,
};
