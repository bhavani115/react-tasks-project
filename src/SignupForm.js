import React, { Component } from "react";

class SignupForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      age: "",
      dob: "",
      contact: "",
      email: "",
      password: "",
      submitted: false,
      errors: {},
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  validateForm = () => {
    const { name, age, dob, contact, email, password } = this.state;
    let errors = {};
    let formIsValid = true;

    if (!name) { formIsValid = false; errors.name = "Name required"; }
    if (!age) { formIsValid = false; errors.age = "Age required"; }
    if (!dob) { formIsValid = false; errors.dob = "DOB required"; }
    if (!contact) { formIsValid = false; errors.contact = "Contact required"; }
    if (!email) { formIsValid = false; errors.email = "Email required"; }
    else if (!/\S+@\S+\.\S+/.test(email)) { formIsValid = false; errors.email = "Invalid email"; }
    if (!password) { formIsValid = false; errors.password = "Password required"; }
    else if (password.length < 6) { formIsValid = false; errors.password = "Password min 6 chars"; }

    this.setState({ errors });
    return formIsValid;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.validateForm()) {
      this.setState({ submitted: true });
    }
  };

  render() {
    const { name, age, dob, contact, email, password, submitted, errors } = this.state;
    return (
      <div style={{ maxWidth: "400px", margin: "auto", marginTop: "20px" }}>
        <h2>Signup Form</h2>
        <form onSubmit={this.handleSubmit}>
          <input name="name" placeholder="Name" value={name} onChange={this.handleChange} />
          <div style={{ color: "red" }}>{errors.name}</div>

          <input name="age" placeholder="Age" value={age} onChange={this.handleChange} />
          <div style={{ color: "red" }}>{errors.age}</div>

          <input name="dob" type="date" value={dob} onChange={this.handleChange} />
          <div style={{ color: "red" }}>{errors.dob}</div>

          <input name="contact" placeholder="Contact" value={contact} onChange={this.handleChange} />
          <div style={{ color: "red" }}>{errors.contact}</div>

          <input name="email" placeholder="Email" value={email} onChange={this.handleChange} />
          <div style={{ color: "red" }}>{errors.email}</div>

          <input name="password" type="password" placeholder="Password" value={password} onChange={this.handleChange} />
          <div style={{ color: "red" }}>{errors.password}</div>

          <button type="submit">Submit</button>
        </form>

        {submitted && <h3 style={{ color: "green" }}>Form is submitted!</h3>}
      </div>
    );
  }
}

export default SignupForm;