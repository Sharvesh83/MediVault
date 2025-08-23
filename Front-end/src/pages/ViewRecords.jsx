import React, { useEffect, useState } from 'react';
import './ViewRecords.css';

// Temporary JSON data for demonstration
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
  // ...add more records as needed...
];

export default function ViewRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate async fetch with temp JSON
    setTimeout(() => {
      setRecords(tempRecords);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <div>Loading records...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <section className="view-records-section">
      <div className="view-records-container">
        <h2 className="view-records-title">Medical Records</h2>
        <ul className="view-records-list">
          {records.map(record => (
            <li key={record.id} className="view-records-item">
              <div className="view-records-date">{record.date}</div>
              <div className="view-records-group">
                <h4 className="view-records-subheading">🩺 Illness & Treatment Details</h4>
                <div><b>Illness / Complaint:</b> {record.illness}</div>
                <div><b>Diagnosis:</b> {record.diagnosis}</div>
                <div><b>Prescribed Medicine:</b> {record.prescribedMedicine}</div>
                <div>
                  <b>Bed Rest:</b> {record.bedRest}
                  {record.bedRest === "Yes" && record.bedRestDuration ? ` (${record.bedRestDuration})` : ""}
                </div>
                <div><b>Recovery Time:</b> {record.recoveryTime}</div>
                <div>
                  <b>Surgery:</b> {record.surgery}
                  {record.surgery === "Yes" && record.surgeryDetails ? ` (${record.surgeryDetails})` : ""}
                </div>
              </div>
              <div className="view-records-group">
                <h4 className="view-records-subheading">👨‍⚕️ Doctor Information</h4>
                <div><b>Name:</b> {record.doctorName}</div>
                <div><b>Specialization:</b> {record.specialization}</div>
                <div><b>Registration No.:</b> {record.registrationNo}</div>
                <div><b>Contact:</b> {record.doctorContact}</div>
              </div>
              <div className="view-records-group">
                <h4 className="view-records-subheading">🏥 Hospital Information</h4>
                <div><b>Name:</b> {record.hospitalName}</div>
                <div><b>Address:</b> {record.hospitalAddress}</div>
                <div><b>City:</b> {record.hospitalCity}</div>
                <div><b>State:</b> {record.hospitalState}</div>
                <div><b>Country:</b> {record.hospitalCountry}</div>
              </div>
              <div className="view-records-group">
                <b>Prescription / Medical Report:</b>
                {record.prescription
                  ? <a href={`/${record.prescription}`} target="_blank" rel="noopener noreferrer">View File</a>
                  : <span>Not uploaded</span>
                }
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
