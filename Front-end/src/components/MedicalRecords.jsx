import React, { useEffect, useState } from "react";
import "./MedicalRecords.css";

function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/records') // Change to your backend endpoint
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setRecords(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading records...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <section className="records">
      <h3 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>My Medical Records</h3>
      {records.map(record => (
        <div key={record.id} className="record-card">
          <h4>{record.patientName}</h4>
          <p><b>Treatment:</b> {record.treatment}</p>
          <p><b>Doctor:</b> {record.doctor}</p>
          <p><b>Hospital:</b> {record.hospital}</p>
        </div>
      ))}
    </section>
  );
}

export default MedicalRecords;
