import { api } from "./api.js";

const studentsDiv = document.getElementById("students");
const saveBtn = document.getElementById("saveBtn");

let localStudents = [];

saveBtn.addEventListener("click", saveStudent);

async function loadStudents() {
  const students = await api.getStudents();

  localStudents = students.map((s) => ({
    id: s.id,
    name: s.name,
    username: s.username,
    email: s.email,

    address: {
      street: s.address.street,
      suite: s.address.suite,
      city: s.address.city,
      zipcode: s.address.zipcode,
      lat: s.address.geo.lat,
      lng: s.address.geo.lng,
    },

    phone: s.phone,
    website: s.website,

    company: {
      name: s.company.name,
      catchPhrase: s.company.catchPhrase,
      bs: s.company.bs,
    },
  }));
  displayStudents();
}

function displayStudents() {
  studentsDiv.innerHTML = localStudents
    .map(
      (s) => `
  <div class="card">
    <strong>${s.id} - ${s.name}</strong><br/>
    Username: ${s.username}<br/>
    Email: ${s.email}<br/><br/>

    Address<br/>
    ${s.address.street}, ${s.address.suite}<br/>
    ${s.address.city}, ${s.address.zipcode}<br/>
    Geo: (${s.address.lat}, ${s.address.lng})<br/><br/>

    Phone: ${s.phone}<br/>
    Website: ${s.website}<br/><br/>

    <strong>Company</strong><br/>
    Name: ${s.company.name}<br/>
    Catch Phrase: ${s.company.catchPhrase}<br/>
    BS: ${s.company.bs}<br/><br/>

    <button onclick="editStudent(${s.id})">Edit</button>
    <button onclick="deleteStudent(${s.id})">Delete</button>
  </div>
`,
    )
    .join("");
}

async function saveStudent() {
  const id = document.getElementById("studentId").value;
  const name = document.getElementById("studentName").value;
  const department = document.getElementById("department").value;

  if (!id) {
    const newStudent = await api.createStudent({ name, department });
    localStudents.push({
      id: newStudent.id,
      name,
      department,
    });
  } else {
    await api.updateStudent(id, { name, department });
    const index = localStudents.findIndex((s) => s.id == id);
    localStudents[index] = { id: Number(id), name, department };
  }

  clearForm();
  displayStudents();
}

window.editStudent = function (id) {
  const student = localStudents.find((s) => s.id === id);
  document.getElementById("studentId").value = student.id;
  document.getElementById("studentName").value = student.name;
  document.getElementById("department").value = student.department;
};

window.deleteStudent = async function (id) {
  await api.deleteStudent(id);
  localStudents = localStudents.filter((s) => s.id !== id);
  displayStudents();
};

function clearForm() {
  document.getElementById("studentId").value = "";
  document.getElementById("studentName").value = "";
  document.getElementById("department").value = "";
}

loadStudents();