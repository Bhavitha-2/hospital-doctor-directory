
import { useState } from "react";

function Appointment({ doctor, onBack }) {
  const [form, setForm] = useState({
    patientName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    reason: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="appointment-page">
        <div className="appointment-card">
          <h1>Appointment Booked Successfully!</h1>
          <p>Thank you, {form.patientName}.</p>
          <p>Doctor: {doctor.name}</p>
          <p>Date: {form.date}</p>
          <p>Time: {form.time}</p>
          <button onClick={onBack}>Back to Doctors</button>
        </div>
      </div>
    );
  }

  return (
    <div className="appointment-page">
      <div className="appointment-card">
        <button onClick={onBack}>Back</button>

        <h1>Book an Appointment</h1>
        <h3>{doctor.name} - {doctor.specialization}</h3>

        <form onSubmit={handleSubmit}>
          <label>Patient Name</label>
          <input
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label>Appointment Date</label>
          <input
            type="date"
            name="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.date}
            onChange={handleChange}
            required
          />

          <label>Preferred Time</label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />

          <label>Reason for Appointment</label>
          <textarea
            name="reason"
            value={form.reason}
            onChange={handleChange}
            placeholder="Describe your health concern"
            required
          />

          <button type="submit">Confirm Appointment</button>
        </form>
      </div>
    </div>
  );
}

export default Appointment;
