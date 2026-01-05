import React, { useState, useEffect } from "react";

const DisplayLeads = () => {
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState("");

  // Fetch CRM leads on component mount
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await fetch("http://localhost:3001/fetch_crm_leads");
        const result = await response.json();

        if (result.success) {
          setLeads(result.leads);
        } else {
          setError(result.details || "An error occurred while fetching CRM leads.");
        }
      } catch (err) {
        setError("An error occurred while connecting to the server.");
      }
    };

    fetchLeads();
  }, []);

  return (
    <div>
      <h1>CRM Leads</h1>

      {/* Show error message if any */}
      {error && <div style={{ color: "red" }}>{error}</div>}

      {/* Display the list of leads */}
      <ul>
        {leads.map((lead) => (
          <li key={lead.id}>
            <p><strong>Name:</strong> {lead.name}</p>
            <p><strong>Email:</strong> {lead.email_from}</p>
            <p><strong>Phone:</strong> {lead.phone}</p>
            <p><strong>Partner ID:</strong> {lead.partner_id[0]}</p> {/* Assuming partner_id is a reference to another model */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DisplayLeads;