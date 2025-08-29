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
    <form onSubmit={handleSubmit} className="medical-form stack">
      <h2 className="section-title">Add Medical Record</h2>
      <div className="group stack">
        <div className="row">
          <input className="input" name="patientName" placeholder="Patient Name" onChange={handleChange} required />
          <input className="input" type="number" name="age" placeholder="Age" onChange={handleChange} required />
        </div>
        <div className="row">
          <input className="input" name="recoveryTime" placeholder="Recovery Time" onChange={handleChange} />
          <input className="input" name="treatment" placeholder="Treatment" onChange={handleChange} />
        </div>
        <div className="row">
          <input className="input" name="doctor" placeholder="Doctor Name" onChange={handleChange} />
          <input className="input" name="hospital" placeholder="Hospital" onChange={handleChange} />
        </div>
        <textarea className="textarea" name="history" placeholder="Previous Medical History" onChange={handleChange}></textarea>
        <input className="input" type="file" name="prescription" accept="application/pdf" onChange={handleChange} />
        <button className="btn" type="submit">Add Record</button>
      </div>
    </form>
  );
}

export default MedicalHistoryForm;
