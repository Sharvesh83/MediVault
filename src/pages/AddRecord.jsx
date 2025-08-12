import React, { useState } from 'react';

export default function AddRecord() {
  const [form, setForm] = useState({
    recoveryTime: '',
    treatment: '',
    doctor: '',
    hospital: '',
    age: '',
    history: '',
    prescription: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Record submitted successfully!");
    console.log(form);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Add Medical Record</h2>
        <input type="text" name="recoveryTime" placeholder="Recovery Time" onChange={handleChange} />
        <input type="text" name="treatment" placeholder="Treatment" onChange={handleChange} />
        <input type="text" name="doctor" placeholder="Doctor Name" onChange={handleChange} />
        <input type="text" name="hospital" placeholder="Hospital Name" onChange={handleChange} />
        <input type="number" name="age" placeholder="Age" onChange={handleChange} />
        <textarea name="history" placeholder="Previous Medical History" onChange={handleChange}></textarea>
        <input type="file" name="prescription" onChange={handleChange} />
        <button type="submit">Save Record</button>
      </form>
    </div>
  );
}
