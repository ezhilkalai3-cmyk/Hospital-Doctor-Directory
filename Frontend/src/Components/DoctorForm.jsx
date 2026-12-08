import { useState } from "react";

const emptyForm = {
  name: "",
  specialization: "",
  phone: "",
  availableDays: ""
};

function DoctorForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? {
          name: initial.name,
          specialization: initial.specialization,
          phone: initial.phone,
          availableDays: initial.availableDays
        }
      : emptyForm
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ok = await onSave(form);

    if (ok && !initial) {
      setForm({ ...emptyForm });
    }
  };

  return (
    <form
      className="card doctor-form"
      onSubmit={handleSubmit}
    >
      <h3>
        {initial
          ? `Edit Doctor #${initial.id}`
          : "Add Doctor"}
      </h3>

      <input
        name="name"
        placeholder="Doctor Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="specialization"
        placeholder="Specialization"
        value={form.specialization}
        onChange={handleChange}
        required
      />

      <input
        name="phone"
        type="tel"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <input
        name="availableDays"
        placeholder="Available Days (e.g. Monday-Friday)"
        value={form.availableDays}
        onChange={handleChange}
        required
      />

      <div className="row">
        <button type="submit">
          {initial ? "Update Doctor" : "Add Doctor"}
        </button>

        {initial && (
          <button
            type="button"
            className="secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default DoctorForm;
