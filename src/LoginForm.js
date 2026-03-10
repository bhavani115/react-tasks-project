import React, { useState, useEffect } from "react";

function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};

    if (!formData.email) tempErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Invalid email";

    if (!formData.password) tempErrors.password = "Password required";
    else if (formData.password.length < 6) tempErrors.password = "Password min 6 chars";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      setSubmittedData(formData);
      setFormData({ email: "", password: "" });
    }
  };

  useEffect(() => { console.log("Login data changed:", formData); }, [formData]);

  return (
    <div style={{ maxWidth: "400px", margin: "auto", marginTop: "40px" }}>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <div style={{ color: "red" }}>{errors.email}</div>

        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} />
        <div style={{ color: "red" }}>{errors.password}</div>

        <button type="submit">Login</button>
      </form>

      {submittedData && (
        <div style={{ marginTop: "20px", color: "green" }}>
          <h4>Submitted Data:</h4>
          <p>Email: {submittedData.email}</p>
          <p>Password: {submittedData.password}</p>
        </div>
      )}
    </div>
  );
}

export default LoginForm;