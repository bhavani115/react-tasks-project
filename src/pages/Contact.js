import React, { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <h1>Contact Page</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" required />
        <br /><br />

        <input placeholder="Email" required />
        <br /><br />

        <textarea placeholder="Message"></textarea>
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {submitted && <h3>Form submitted successfully!</h3>}
    </div>
  );
}

export default Contact;