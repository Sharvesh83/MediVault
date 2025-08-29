import React, { useState } from 'react';
import ErrorMessage from '../components/ErrorMessage';
import './AddRecord.css';

export default function AddRecord() {
  const [expanded, setExpanded] = useState({
    personal: false,
    illness: false,
    doctor: false,
    hospital: false
  });

  const [form, setForm] = useState({
    name: '', age: '', date: '',
    weight: '', height: '', bloodPressure: '', temperature: '',
    illness: '', diagnosis: '', prescribedMedicine: '',
    bedRest: 'No', bedRestDuration: '', recoveryTime: '',
    surgery: 'No', surgeryDetails: '',
    doctorName: '', specialization: '', registrationNo: '', doctorContact: '',
    hospitalName: '', hospitalAddress: '', hospitalCity: '',
    hospitalState: '', hospitalCountry: '', prescription: null
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const toggleSection = (section) =>
    setExpanded((prev) => ({ ...prev, [section]: !prev[section] }));

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'prescription' && files && files) {
      const file = files;
      if (file.size > 5 * 1024 * 1024) {
        setError('File size should be less than 5MB.');
        return;
      }
      setForm({ ...form, [name]: file });
    } else {
      setForm({ ...form, [name]: value });
    }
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
      const res = await fetch('/api/records', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('Failed to submit');
      alert('Record submitted successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-record-form form stack">
      {/* Personal Details */}
      <div className="section-header">
        <h3 className="add-record-subheading">👤 Personal Details</h3>
        <button
          id="header-personal"
          type="button"
          className="toggle-btn"
          aria-expanded={expanded.personal}
          aria-controls="panel-personal"
          onClick={() => toggleSection('personal')}
        >
          {expanded.personal ? '−' : '+'}
        </button>
      </div>
      <div
        id="panel-personal"
        role="region"
        aria-labelledby="header-personal"
        className={`section-body ${expanded.personal ? 'is-open' : ''}`}
        aria-hidden={!expanded.personal}
      >
        <div className="section-body-inner">
          <div className="row">
            <input className="input" type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
            <input className="input" type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange} required />
            <input className="input" type="date" name="date" value={form.date} onChange={handleChange} required />
          </div>
          <div className="row">
            <input className="input" type="text" name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} />
            <input className="input" type="text" name="height" placeholder="Height (cm)" value={form.height} onChange={handleChange} />
            <input className="input" type="text" name="bloodPressure" placeholder="Blood Pressure" value={form.bloodPressure} onChange={handleChange} />
            <input className="input" type="text" name="temperature" placeholder="Temperature (°C)" value={form.temperature} onChange={handleChange} />
          </div>
        </div>
      </div>

      {/* Illness & Treatment */}
      <div className="section-header">
        <h3 className="add-record-subheading">🩺 Illness & Treatment Details</h3>
        <button
          id="header-illness"
          type="button"
          className="toggle-btn"
          aria-expanded={expanded.illness}
          aria-controls="panel-illness"
          onClick={() => toggleSection('illness')}
        >
          {expanded.illness ? '−' : '+'}
        </button>
      </div>
      <div
        id="panel-illness"
        role="region"
        aria-labelledby="header-illness"
        className={`section-body ${expanded.illness ? 'is-open' : ''}`}
        aria-hidden={!expanded.illness}
      >
        <div className="section-body-inner">
          <input className="input" type="text" name="illness" placeholder="Illness / Complaint" value={form.illness} onChange={handleChange} required />
          <textarea className="textarea" name="diagnosis" placeholder="Diagnosis" value={form.diagnosis} onChange={handleChange} required />
          <input className="input" type="text" name="prescribedMedicine" placeholder="Prescribed Medicine" value={form.prescribedMedicine} onChange={handleChange} />
          <div className="add-record-row">
            <label>Prescribed Bed Rest:</label>
            <select className="select" name="bedRest" value={form.bedRest} onChange={handleChange}>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {form.bedRest === 'Yes' && (
              <input className="input" type="text" name="bedRestDuration" placeholder="Duration (e.g. 5 days)" value={form.bedRestDuration} onChange={handleChange} />
            )}
          </div>
          <input className="input" type="text" name="recoveryTime" placeholder="Recovery Time (Expected/Actual)" value={form.recoveryTime} onChange={handleChange} />
          <div className="add-record-row">
            <label>Surgery:</label>
            <select className="select" name="surgery" value={form.surgery} onChange={handleChange}>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            {form.surgery === 'Yes' && (
              <textarea className="textarea" name="surgeryDetails" placeholder="Surgery Details" value={form.surgeryDetails} onChange={handleChange} />
            )}
          </div>
        </div>
      </div>

      {/* Doctor Info */}
      <div className="section-header">
        <h3 className="add-record-subheading">👨‍⚕️ Doctor Information</h3>
        <button
          id="header-doctor"
          type="button"
          className="toggle-btn"
          aria-expanded={expanded.doctor}
          aria-controls="panel-doctor"
          onClick={() => toggleSection('doctor')}
        >
          {expanded.doctor ? '−' : '+'}
        </button>
      </div>
      <div
        id="panel-doctor"
        role="region"
        aria-labelledby="header-doctor"
        className={`section-body ${expanded.doctor ? 'is-open' : ''}`}
        aria-hidden={!expanded.doctor}
      >
        <div className="section-body-inner">
          <div className="row">
            <input className="input" type="text" name="doctorName" placeholder="Doctor Name" value={form.doctorName} onChange={handleChange} required />
            <input className="input" type="text" name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} />
          </div>
          <div className="row">
            <input className="input" type="text" name="registrationNo" placeholder="Registration No." value={form.registrationNo} onChange={handleChange} />
            <input className="input" type="text" name="doctorContact" placeholder="Contact" value={form.doctorContact} onChange={handleChange} />
          </div>
        </div>
      </div>

      {/* Hospital Info */}
      <div className="section-header">
        <h3 className="add-record-subheading">🏥 Hospital Information</h3>
        <button
          id="header-hospital"
          type="button"
          className="toggle-btn"
          aria-expanded={expanded.hospital}
          aria-controls="panel-hospital"
          onClick={() => toggleSection('hospital')}
        >
          {expanded.hospital ? '−' : '+'}
        </button>
      </div>
      <div
        id="panel-hospital"
        role="region"
        aria-labelledby="header-hospital"
        className={`section-body ${expanded.hospital ? 'is-open' : ''}`}
        aria-hidden={!expanded.hospital}
      >
        <div className="section-body-inner">
          <div className="row">
            <input className="input" type="text" name="hospitalName" placeholder="Hospital Name" value={form.hospitalName} onChange={handleChange} />
            <input className="input" type="text" name="hospitalAddress" placeholder="Address" value={form.hospitalAddress} onChange={handleChange} />
          </div>
          <div className="row">
            <input className="input" type="text" name="hospitalCity" placeholder="City" value={form.hospitalCity} onChange={handleChange} />
            <input className="input" type="text" name="hospitalState" placeholder="State" value={form.hospitalState} onChange={handleChange} />
            <input className="input" type="text" name="hospitalCountry" placeholder="Country" value={form.hospitalCountry} onChange={handleChange} />
          </div>
          <div className="add-record-upload-row">
            <label>Prescription / Medical Reports Upload:</label>
            <input className="input" type="file" name="prescription" accept="application/pdf,image/*" onChange={handleChange} />
          </div>
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn add-record-submit-btn">
        {loading ? 'Saving...' : 'Save Record'}
      </button>
      <ErrorMessage error={error} />
    </form>
  );
}
