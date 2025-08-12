import React from 'react';

export default function ViewRecords() {
  const dummyData = [
    { id: 1, doctor: "Dr. Smith", treatment: "Fracture Treatment", date: "2024-05-12" },
    { id: 2, doctor: "Dr. John", treatment: "Fever", date: "2023-10-08" }
  ];

  return (
    <div>
      <div className="records">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Medical Records</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {dummyData.map(record => (
            <li key={record.id} className="record-card">
              <span style={{ fontWeight: 500 }}>{record.date}</span> - {record.treatment} by <span style={{ color: '#3498db' }}>{record.doctor}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
