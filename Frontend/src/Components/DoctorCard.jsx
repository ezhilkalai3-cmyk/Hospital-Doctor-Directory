
function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <h3>Dr. {doctor.name}</h3>

      <p>
        <strong>Specialization:</strong>{" "}
        {doctor.specialization}
      </p>

      <p>
        <strong>Phone:</strong> {doctor.phone}
      </p>

      <p>
        <strong>Available Days:</strong>{" "}
        {doctor.availableDays}
      </p>
    </div>
  );
}

export default DoctorCard;
