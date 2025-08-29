import React from 'react';

export default function RecordDetails({ record }) {
  if (!record) return null;

  return (
    <li className="list-item stack">
      <div className="row" style={{justifyContent:'space-between'}}>
        <div style={{fontWeight:700}}>
          {new Date(record.date).toLocaleDateString("en-IN", {year:"numeric", month:"short", day:"numeric"})}
        </div>
        <div className="section-title" style={{margin:0}}>🩺 Details</div>
      </div>

      <div className="stack">
        <div><b>Illness / Complaint:</b> {record.illness || "N/A"}</div>
        <div><b>Diagnosis:</b> {record.diagnosis || "N/A"}</div>
        <div><b>Prescribed Medicine:</b> {record.prescribedMedicine || "N/A"}</div>
        <div>
          <b>Bed Rest:</b> {record.bedRest}
          {record.bedRest === "Yes" && record.bedRestDuration ? ` (${record.bedRestDuration})` : ""}
        </div>
        <div><b>Recovery Time:</b> {record.recoveryTime || "N/A"}</div>
        <div>
          <b>Surgery:</b> {record.surgery}
          {record.surgery === "Yes" && record.surgeryDetails ? ` (${record.surgeryDetails})` : ""}
        </div>
      </div>

      <div className="stack">
        <div className="section-title" style={{marginTop:6}}>👨‍⚕️ Doctor Information</div>
        <div><b>Name:</b> {record.doctorName || "N/A"}</div>
        <div><b>Specialization:</b> {record.specialization || "N/A"}</div>
        <div><b>Registration No.:</b> {record.registrationNo || "N/A"}</div>
        <div><b>Contact:</b> {record.doctorContact || "N/A"}</div>
      </div>

      <div className="stack">
        <div className="section-title" style={{marginTop:6}}>🏥 Hospital Information</div>
        <div><b>Name:</b> {record.hospitalName || "N/A"}</div>
        <div><b>Address:</b> {record.hospitalAddress || "N/A"}</div>
        <div><b>City:</b> {record.hospitalCity || "N/A"}</div>
        <div><b>State:</b> {record.hospitalState || "N/A"}</div>
        <div><b>Country:</b> {record.hospitalCountry || "N/A"}</div>
      </div>

      <div>
        <b>Prescription / Medical Report:</b>{" "}
        {record.prescription ? (
          <a href={`/${record.prescription}`} target="_blank" rel="noopener noreferrer">
            View File
          </a>
        ) : (
          <span>Not uploaded</span>
        )}
      </div>
    </li>
  );
}
