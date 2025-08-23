import React, { useState } from "react";
import "./MedicalHistoryForm.css";

function MedicalHistoryForm() {
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    recoveryTime: "",
    treatment: "",
    doctor: "",
    hospital: "",
    history: "",
    prescription: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Record Added Successfully!");
  };

  return (
    <form onSubmit={handleSubmit} className="medical-form">
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Add Medical Record</h2>
      <input name="patientName" placeholder="Patient Name" onChange={handleChange} required />
      <input type="number" name="age" placeholder="Age" onChange={handleChange} required />
      <input name="recoveryTime" placeholder="Recovery Time" onChange={handleChange} />
      <input name="treatment" placeholder="Treatment" onChange={handleChange} />
      <input name="doctor" placeholder="Doctor Name" onChange={handleChange} />
      <input name="hospital" placeholder="Hospital" onChange={handleChange} />
      <textarea name="history" placeholder="Previous Medical History" onChange={handleChange}></textarea>
      <input type="file" name="prescription" accept="application/pdf" onChange={handleChange} />
      <button type="submit">Add Record</button>
    </form>
  );
}

export default MedicalHistoryForm;
