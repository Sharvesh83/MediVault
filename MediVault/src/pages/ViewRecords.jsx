import React from 'react';

export default function ViewRecords() {
  const dummyData = [
    { id: 1, doctor: "Dr. Smith", treatment: "Fracture Treatment", date: "2024-05-12" },
    { id: 2, doctor: "Dr. John", treatment: "Fever", date: "2023-10-08" }
  ];

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Medical Records</h2>
      <ul>
        {dummyData.map(record => (
          <li key={record.id}>
            {record.date} - {record.treatment} by {record.doctor}
          </li>
        ))}
      </ul>
    </div>
  );
}
