import { useEffect, useState } from "react";
import CRMForm from "./components/CRMForm";
import DisplayLeads from "./components/DisplayLeads";
// import "./App.css";
import "./form.css";

function App() {
  // const [uid, setUid] = useState(null);
  // const [partners, setPartners] = useState([]);

  // useEffect(() => {
  //   async function authenticate() {
  //     const response = await fetch("http://localhost:3001/api/authenticate");
  //     const data = await response.json();
  //     setUid(data.uid);
  //   }

  //   authenticate();
  // }, []);

  // useEffect(() => {
  //   if (uid) {
  //     async function fetchPartners() {
  //       const response = await fetch(`http://localhost:3001/api/partners?uid=${uid}`);
  //       const data = await response.json();
  //       setPartners(data.partners);
  //     }
  //     fetchPartners();
  //   }
  // }, [uid]);
  // State to track which component to show
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleToggleView = () => {
    setIsFormVisible(!isFormVisible);
  };

  return (
    <div>
      <h1>CRM System</h1>

      {/* Button to toggle between CRM Form and Display Leads */}
      <button onClick={handleToggleView}>
        {isFormVisible ? "Show Leads" : "Create CRM Lead"}
      </button>

      {/* Conditionally render either CRMForm or DisplayLeads */}
      {isFormVisible ? <CRMForm /> : <DisplayLeads />}
    </div>
  );
}

export default App;