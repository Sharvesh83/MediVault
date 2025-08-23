import React, { useState } from 'react';
import './AddRecord.css';

export default function AddRecord() {
  const [expanded, setExpanded] = useState({
    personal: false,
    illness: false,
    doctor: false,
    hospital: false
  });

  const [form, setForm] = useState({
    // Personal Details
    name: '',
    age: '',
    date: '',
    weight: '',
    height: '',
    bloodPressure: '',
    temperature: '',

    // Illness & Treatment
    illness: '',
    diagnosis: '',
    prescribedMedicine: '',
    bedRest: 'No',
    bedRestDuration: '',
    recoveryTime: '',
    surgery: 'No',
    surgeryDetails: '',

    // Doctor Info
    doctorName: '',
    specialization: '',
    registrationNo: '',
    doctorContact: '',

    // Hospital Info
    hospitalName: '',
    hospitalAddress: '',
    hospitalCity: '',
    hospitalState: '',
    hospitalCountry: '',
    prescription: null
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const toggleSection = (section) => {
    setExpanded((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== '') formData.append(key, value);
    });

    try {
      const res = await fetch('/api/records', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) throw new Error('Failed to submit');
      alert('Record submitted successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-record-form">

      {/* Personal Details */}
      <div className="section-header">
        <h3 className="add-record-subheading">👤 Personal Details</h3>
        <button type="button" className="toggle-btn" onClick={() => toggleSection('personal')}>
          {expanded.personal ? '-' : '+'}
        </button>
      </div>
      {expanded.personal && (
        <div className="section-body">
          <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
          <input type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange} required />
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
          <input type="text" name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} />
          <input type="text" name="height" placeholder="Height (cm)" value={form.height} onChange={handleChange} />
          <input type="text" name="bloodPressure" placeholder="Blood Pressure" value={form.bloodPressure} onChange={handleChange} />
          <input type="text" name="temperature" placeholder="Temperature (°C)" value={form.temperature} onChange={handleChange} />
        </div>
      )}

      {/* Illness & Treatment */}
      <div className="section-header">
        <h3 className="add-record-subheading">🩺 Illness & Treatment Details</h3>
        <button type="button" className="toggle-btn" onClick={() => toggleSection('illness')}>
          {expanded.illness ? '-' : '+'}
        </button>
      </div>
      {expanded.illness && (
        <div className="section-body">
          <input type="text" name="illness" placeholder="Illness / Complaint" value={form.illness} onChange={handleChange} required />
          <textarea name="diagnosis" placeholder="Diagnosis" value={form.diagnosis} onChange={handleChange} required />
          <input type="text" name="prescribedMedicine" placeholder="Prescribed Medicine" value={form.prescribedMedicine} onChange={handleChange} />
          <div className="add-record-row">
            <label>Prescribed Bed Rest:</label>
            <select name="bedRest" value={form.bedRest} onChange={handleChange}>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {form.bedRest === 'Yes' && (
              <input type="text" name="bedRestDuration" placeholder="Duration (e.g. 5 days)" value={form.bedRestDuration} onChange={handleChange} />
            )}
          </div>
          <input type="text" name="recoveryTime" placeholder="Recovery Time (Expected/Actual)" value={form.recoveryTime} onChange={handleChange} />
          <div className="add-record-row">
            <label>Surgery:</label>
            <select name="surgery" value={form.surgery} onChange={handleChange}>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {form.surgery === 'Yes' && (
              <textarea name="surgeryDetails" placeholder="Surgery Details" value={form.surgeryDetails} onChange={handleChange} />
            )}
          </div>
        </div>
      )}

      {/* Doctor Info */}
      <div className="section-header">
        <h3 className="add-record-subheading">👨‍⚕️ Doctor Information</h3>
        <button type="button" className="toggle-btn" onClick={() => toggleSection('doctor')}>
          {expanded.doctor ? '-' : '+'}
        </button>
      </div>
      {expanded.doctor && (
        <div className="section-body">
          <input type="text" name="doctorName" placeholder="Doctor Name" value={form.doctorName} onChange={handleChange} required />
          <input type="text" name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} />
          <input type="text" name="registrationNo" placeholder="Registration No." value={form.registrationNo} onChange={handleChange} />
          <input type="text" name="doctorContact" placeholder="Contact" value={form.doctorContact} onChange={handleChange} />
        </div>
      )}

      {/* Hospital Info */}
      <div className="section-header">
        <h3 className="add-record-subheading">🏥 Hospital Information</h3>
        <button type="button" className="toggle-btn" onClick={() => toggleSection('hospital')}>
          {expanded.hospital ? '-' : '+'}
        </button>
      </div>
      {expanded.hospital && (
        <div className="section-body">
          <input type="text" name="hospitalName" placeholder="Hospital Name" value={form.hospitalName} onChange={handleChange} />
          <input type="text" name="hospitalAddress" placeholder="Address" value={form.hospitalAddress} onChange={handleChange} />
          <input type="text" name="hospitalCity" placeholder="City" value={form.hospitalCity} onChange={handleChange} />
          <input type="text" name="hospitalState" placeholder="State" value={form.hospitalState} onChange={handleChange} />
          <input type="text" name="hospitalCountry" placeholder="Country" value={form.hospitalCountry} onChange={handleChange} />
          <div className="add-record-upload-row">
            <label>Prescription / Medical Reports Upload:</label>
            <input type="file" name="prescription" accept="application/pdf,image/*" onChange={handleChange} />
          </div>
        </div>
      )}

      <button type="submit" disabled={loading} className="add-record-submit-btn">
        {loading ? 'Saving...' : 'Save Record'}
      </button>
      {error && <div className="add-record-error">Error: {error}</div>}
    </form>
  );
}
