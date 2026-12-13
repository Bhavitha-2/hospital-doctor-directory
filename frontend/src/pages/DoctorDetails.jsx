
function DoctorDetails({ doctor, onBack, onBook }) {
  return (
    <div className="details-page">

      <button className="back-button" onClick={onBack}>
        ← Back to Doctors
      </button>

      <div className="details-card">

        <div className="details-header">
          <div className="large-doctor-icon">👨‍⚕️</div>

          <div>
            <h1>{doctor.name}</h1>
            <h3>{doctor.specialization}</h3>
            <p>⭐ {doctor.rating} Rating</p>
          </div>
        </div>

        <hr />

        <h2>Professional Information</h2>

        <div className="details-grid">

          <div>
            <strong>Qualification</strong>
            <p>{doctor.qualification}</p>
          </div>

          <div>
            <strong>Experience</strong>
            <p>{doctor.experience}</p>
          </div>

          <div>
            <strong>Hospital</strong>
            <p>{doctor.hospital}</p>
          </div>

          <div>
            <strong>Location</strong>
            <p>{doctor.location}</p>
          </div>

          <div>
            <strong>Consultation Fee</strong>
            <p>₹{doctor.fee}</p>
          </div>

          <div>
            <strong>Languages</strong>
            <p>{doctor.languages}</p>
          </div>

        </div>

        <hr />

        <h2>About Doctor</h2>
        <p>{doctor.about}</p>

        <button className="book-button" onClick={onBook}>
          Book Appointment
        </button>

      </div>
    </div>
  );
}

export default DoctorDetails;
