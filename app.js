function DoctorPatientApp() {
  const [patients, setPatients] = React.useState([]);
  const [name, setName] = React.useState('');
  const [age, setAge] = React.useState('');
  const [doctor, setDoctor] = React.useState('');

  const addPatient = () => {
    if (!name || !age || !doctor) return alert("Please fill all details!");
    const newPatient = { name, age, doctor };
    setPatients([...patients, newPatient]);
    setName(''); setAge(''); setDoctor('');
  };

  const removePatient = (index) => {
    setPatients(patients.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <h1>🏥 Doctor-Patient Management</h1>
      <input
        type="text"
        placeholder="Patient Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
        <option value="">Select Doctor</option>
        <option value="Dr. Kumar">Dr. Kumar</option>
        <option value="Dr. Priya">Dr. Priya</option>
        <option value="Dr. Raj">Dr. Raj</option>
      </select>
      <button onClick={addPatient}>Add Patient</button>

      <div className="list">
        <h3>Patient List</h3>
        {patients.length === 0 ? (
          <p>No patients added yet.</p>
        ) : (
          patients.map((p, i) => (
            <div key={i} className="item">
              <span>{p.name}, {p.age} yrs - {p.doctor}</span>
              <button className="remove-btn" onClick={() => removePatient(i)}>X</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<DoctorPatientApp />);
