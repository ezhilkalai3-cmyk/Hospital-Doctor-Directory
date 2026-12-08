import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import DoctorForm from "../Components/DoctorForm";
import DoctorCard from "../Components/DoctorCard";

function Doctor() {
  const { isAdmin } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);


  const loadDoctors = async () => {
    try {
      const { data } = await api.get("/doctors");
      setDoctors(data);
      setError("");
    } catch {
      setError("Could not load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleSave = async (doctor) => {
    try {
      if (editing) {
        await api.put(`/doctors/${editing.id}`, doctor);
      } else {
        await api.post("/doctors", doctor);
      }

      setEditing(null);
      await loadDoctors();
      return true;
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Only admins can add or update doctors"
          : "Could not save doctor"
      );
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) {
      return;
    }

    try {
      await api.delete(`/doctors/${id}`);
      await loadDoctors();

      if (editing?.id === id) {
        setEditing(null);
      }
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Only admins can delete doctors"
          : "Could not delete doctor"
      );
    }
  };

  return (
    <div className="doctor-page">
      <h2>Hospital Doctor Directory</h2>

      <p>Find doctors and view their availability.</p>

      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <DoctorForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p>Loading doctors...</p>
      ) : doctors.length === 0 ? (
        <p>No doctors available.</p>
      ) : (
        <div className="doctor-list">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="doctor-item">
              <DoctorCard doctor={doctor} />

              {isAdmin && (
                <div className="row">
                  <button
                    className="secondary"
                    onClick={() => setEditing(doctor)}
                  >
                    Edit
                  </button>

                  <button
                    className="danger"
                    onClick={() => handleDelete(doctor.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Doctor;
