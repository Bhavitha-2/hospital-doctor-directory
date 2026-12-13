
function DoctorCard({ doctor, onViewDetails }) {
  return (
    <div className="doctor-card">

      <div className="doctor-icon">👨‍⚕️</div>

      <h3>{doctor.name}</h3>

      <p className="specialization">
        {doctor.specialization}
      </p>

      <p>Experience: {doctor.experience}</p>
      <p>Hospital: {doctor.hospital}</p>
      <p>Location: {doctor.location}</p>
      <p>Rating: ⭐ {doctor.rating}</p>
      <p>Consultation Fee: ₹{doctor.fee}</p>

      <button onClick={() => onViewDetails(doctor)}>
        View Details
      </button>

    </div>
  );
}

export default DoctorCard;


