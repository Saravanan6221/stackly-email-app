import React, { useEffect, useState } from "react";

const API_BASE = "/api";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [emails, setEmails] = useState([]);
  const [status, setStatus] = useState("");

  const fetchEmails = async () => {
    const res = await fetch(`${API_BASE}/emails`);
    const data = await res.json();
    setEmails(data);
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    const res = await fetch(`${API_BASE}/emails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (res.ok) {
      setStatus(data.message);
      setForm({ name: "", email: "", subject: "", message: "" });
      fetchEmails();
    } else {
      setStatus("Failed to save email");
    }
  };

  return (
    <div className="container">
      <h1>Email Application</h1>

      <form onSubmit={handleSubmit} className="card">
        <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
        <input name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
        <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />
        <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} required />
        <button type="submit">Send</button>
        <p>{status}</p>
      </form>

      <div className="card">
        <h2>Submitted Emails</h2>
        {emails.map((item) => (
          <div key={item.id} className="email-item">
            <h3>{item.subject}</h3>
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Message:</strong> {item.message}</p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
}
