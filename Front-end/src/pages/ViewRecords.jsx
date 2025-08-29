import React, { useEffect, useState } from 'react';
import './ViewRecords.css';
import RecordDetails from '../components/RecordDetails';
import ErrorMessage from '../components/ErrorMessage';

const tempRecords = [
  {
    id: 1,
    date: "2024-06-01",
    illness: "Diabetes",
    diagnosis: "Type 2 Diabetes",
    prescribedMedicine: "Metformin",
    bedRest: "No",
    bedRestDuration: "",
    recoveryTime: "N/A",
    surgery: "No",
    surgeryDetails: "",
    doctorName: "Dr. Smith",
    specialization: "Endocrinologist",
    registrationNo: "REG123",
    doctorContact: "1234567890",
    hospitalName: "City Hospital",
    hospitalAddress: "123 Main St",
    hospitalCity: "Metropolis",
    hospitalState: "StateX",
    hospitalCountry: "CountryY",
    prescription: "prescription1.pdf"
  },
  {
    id: 2,
    date: "2024-06-10",
    illness: "Fracture",
    diagnosis: "Hairline fracture in left arm",
    prescribedMedicine: "Painkillers",
    bedRest: "Yes",
    bedRestDuration: "7 days",
    recoveryTime: "2 weeks",
    surgery: "No",
    surgeryDetails: "",
    doctorName: "Dr. Lee",
    specialization: "Orthopedic",
    registrationNo: "REG456",
    doctorContact: "9876543210",
    hospitalName: "Metro Hospital",
    hospitalAddress: "456 Side St",
    hospitalCity: "Gotham",
    hospitalState: "StateY",
    hospitalCountry: "CountryZ",
    prescription: "prescription2.pdf"
  }
];

export default function ViewRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      try { setRecords(tempRecords); setLoading(false); }
      catch { setError('Failed to load records.'); setLoading(false); }
    }, 600);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <div className="container" style={{padding:'20px 0'}}>Loading records...</div>;

  return (
    <section className="view-records-section">
      <div className="container">
        <h2 className="view-records-title">Medical Records</h2>
        <ErrorMessage error={error} />
        {records.length === 0 && !error ? (
          <div className="view-records-empty">No records found.</div>
        ) : (
          <ul className="view-records-list">
            {records.map(record => (
              <RecordDetails key={record.id} record={record} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
