const API_URL = "https://jsonplaceholder.typicode.com/users";

let students = [];

const studentTableBody = document.getElementById("studentTableBody");
const studentForm = document.getElementById("studentForm");
const searchInput = document.getElementById("search");
const statusMessage = document.getElementById("statusMessage");

// Fetch Students
async function fetchStudents() {

  showStatus("Loading students...", "loading");

  try {

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch student data");
    }

    const data = await response.json();

    students = data.map((item, index) => ({
      id: item.id || index + 1,
      name: item.name,
      email: item.email || "student@example.com",
      course: item.company ? item.company.bs : "Computer Science",
      age: item.age || 20
    }));

    clearStatus();
    renderFilteredStudents();

  } catch (error) {

    showStatus("Error loading students: " + error.message, "error");

  }
}

// Display Students
function renderStudents(list) {

  studentTableBody.innerHTML = "";

  if (list.length === 0) {

    studentTableBody.innerHTML =
      `<tr><td colspan="6">No students found.</td></tr>`;

    return;
  }

  list.forEach((student) => {

    const tr = document.createElement("tr");

    const values = [
      student.id,
      student.name,
      student.email,
      student.course,
      student.age
    ];

    values.forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });

    const actionTd = document.createElement("td");

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      deleteStudent(student.id);
    });

    actionTd.appendChild(deleteButton);
    tr.appendChild(actionTd);

    studentTableBody.appendChild(tr);

  });
}

// Add New Student
studentForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const course = document.getElementById("course").value.trim();
  const age = document.getElementById("age").value.trim();

  if (!name || !email || !course || !age) {

    alert("Please fill in all fields.");

    return;
  }

  const newStudent = {
    name: name,
    email: email,
    course: course,
    age: Number(age)
  };

  showStatus("Adding student...", "loading");

  try {

    const response = await fetch(API_URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(newStudent)

    });

    if (!response.ok) {
      throw new Error("Failed to add student");
    }

    const createdStudent = await response.json();

    createdStudent.id =
      Math.max(0, ...students.map(s => Number(s.id))) + 1;

    students.push(createdStudent);

    renderFilteredStudents();

    studentForm.reset();

    showStatus("Student added successfully!", "success");

  } catch (error) {

    showStatus("Error adding student: " + error.message, "error");

  }

});

// Delete Student
async function deleteStudent(id) {

  if (!confirm("Are you sure you want to delete this student?")) {
    return;
  }

  showStatus("Deleting student...", "loading");

  try {

    const response = await fetch(`${API_URL}/${id}`, {

      method: "DELETE"

    });

    if (!response.ok) {
      throw new Error("Failed to delete student");
    }

    students = students.filter((student) => student.id !== id);

    renderFilteredStudents();

    showStatus("Student deleted successfully!", "success");

  } catch (error) {

    showStatus("Error deleting student: " + error.message, "error");

  }
}

// Search Students
function renderFilteredStudents() {

  const query = searchInput.value.toLowerCase().trim();

  const filtered = students.filter((student) => {

    return (
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
    );

  });

  renderStudents(filtered);
}

searchInput.addEventListener("input", renderFilteredStudents);

// Show Status Message
function showStatus(message, type) {

  statusMessage.textContent = message;

  statusMessage.className = `status-msg ${type}`;

}

// Clear Status Message
function clearStatus() {

  statusMessage.textContent = "";

  statusMessage.className = "status-msg";

}

// Load Students
fetchStudents();