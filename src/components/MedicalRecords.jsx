import React from "react";
import "./MedicalRecords.css";

function MedicalRecords() {
  // For now, dummy records — replace with backend fetch later
  const records = [
    { id: 1, patientName: "John Doe", treatment: "Knee Surgery", doctor: "Dr. Smith", hospital: "City Hospital" },
    { id: 2, patientName: "Jane Roe", treatment: "Flu", doctor: "Dr. Lee", hospital: "HealthCare Center" }
  ];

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
