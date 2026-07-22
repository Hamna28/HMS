let patients = [];
let doctors = [];
let visits = [];

const patientTableBody = document.getElementById("patientTable");
const doctorTableBody = document.getElementById("doctorTable");
const visitTableBody = document.getElementById("visitTable");
const vPatientDropdown = document.getElementById("vPatient");
const vDoctorDropdown = document.getElementById("vDoctor");

function populatePatientDropdown() {
    vPatientDropdown.innerHTML = '<option value="" disabled selected>Select Patient</option>';
    patients.forEach(p => {
        const option = document.createElement('option');
        option.value = p.name;
        option.textContent = p.name;
        vPatientDropdown.appendChild(option);
    });
}

function populateDoctorDropdown() {
    vDoctorDropdown.innerHTML = '<option value="" disabled selected>Select Doctor</option>';
    doctors.forEach(d => {
        const option = document.createElement('option');
        option.value = d.name;
        option.textContent = d.name;
        vDoctorDropdown.appendChild(option);
    });
}

document.getElementById("patientForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const pName = document.getElementById("pName").value.trim();
    const pAge = document.getElementById("pAge").value;
    const pGender = document.getElementById("pGender").value;

    if (!pName || !pAge || !pGender) return;

    patients.push({ name: pName, age: pAge, gender: pGender });

    patientTableBody.innerHTML += `
        <tr><td>${pName}</td><td>${pAge}</td><td>${pGender}</td></tr>
    `;

    populatePatientDropdown();

    this.reset();
});

document.getElementById("doctorForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const dName = document.getElementById("dName").value.trim();
    const dSpec = document.getElementById("dSpec").value.trim();

    if (!dName || !dSpec) return;

    doctors.push({ name: dName, spec: dSpec });

    doctorTableBody.innerHTML += `
        <tr><td>${dName}</td><td>${dSpec}</td></tr>
    `;

    populateDoctorDropdown();

    this.reset();
});

document.getElementById("visitForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const patient = vPatientDropdown.value;
    const doctor = vDoctorDropdown.value;
    const date = document.getElementById("vDate").value;
    const desc = document.getElementById("vDesc").value.trim();

    if (!patient || !doctor || !date || !desc) {
        alert("Please ensure all fields are selected/filled.");
        return;
    }

    visits.push({ patient, doctor, date, desc });
    visitTableBody.innerHTML += `
        <tr><td>${patient}</td><td>${doctor}</td><td>${date}</td><td>${desc}</td></tr>
    `;

    this.reset();

    vPatientDropdown.value = "";
    vDoctorDropdown.value = "";
});

function exportCSV() {
    let csv = "Hospital Records\n\n";

    csv += "Patients\nName,Age,Gender\n";
    patients.forEach(p => {
        csv += `"${p.name}","${p.age}","${p.gender}"\n`;
    });

    csv += "\nDoctors\nName,Specialization\n";
    doctors.forEach(d => {
        csv += `"${d.name}","${d.spec}"\n`;
    });

    csv += "\nVisits\nPatient,Doctor,Date,Description\n";
    visits.forEach(v => {
        const safeDesc = v.desc.replace(/"/g, '""');
        csv += `"${v.patient}","${v.doctor}","${v.date}","${safeDesc}"\n`;
    });

    let file = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    let a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = "hospital_records.csv";
    document.body.appendChild(a); 
    a.click();
    document.body.removeChild(a);
}