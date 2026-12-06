const BASE_URL = "https://crat-students.onrender.com/students";

const getStudentsBtn = document.getElementById("get-students-btn");
const studentsTableBody = document.querySelector("#students-table tbody");
const addStudentForm = document.getElementById("add-student-form");

async function getStudents() {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    const students = await response.json();
    renderStudents(students);
  } catch (error) {
    console.error("Помилка при отриманні студентів:", error);
  }
}

function renderStudents(students) {
  const markup = students
    .map(
      ({ id, name, age, email }) => `
      <tr>
        <td>${id}</td>
        <td>${name}</td>
        <td>${age}</td>
        <td>${email}</td>
        <td>
          <button type="button" class="update-btn" data-id="${id}">Оновити</button>
          <button type="button" class="delete-btn" data-id="${id}">Видалити</button>
        </td>
      </tr>
    `
    )
    .join("");

  studentsTableBody.innerHTML = markup;
}

async function addStudent(e) {
  e.preventDefault();

  const newStudent = {
    name: document.getElementById("name").value.trim(),
    age: Number(document.getElementById("age").value),
    email: document.getElementById("email").value.trim(),
  };

  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newStudent),
    });

    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    await response.json();
    addStudentForm.reset();
    await getStudents();
  } catch (error) {
    console.error("Помилка при додаванні студента:", error);
  }
}

async function updateStudent(id) {
  const newName = prompt("Введіть нове ім'я (залиште порожнім, щоб не змінювати):");
  const newAge = prompt("Введіть новий вік (залиште порожнім, щоб не змінювати):");

  const updatedData = {};
  if (newName !== null && newName.trim() !== "") {
    updatedData.name = newName.trim();
  }
  if (newAge !== null && newAge.trim() !== "" && !isNaN(Number(newAge))) {
    updatedData.age = Number(newAge);
  }

  if (Object.keys(updatedData).length === 0) return;

  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    await response.json();
    await getStudents();
  } catch (error) {
    console.error("Помилка при оновленні студента:", error);
  }
}

async function deleteStudent(id) {
  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    await getStudents();
  } catch (error) {
    console.error("Помилка при видаленні студента:", error);
  }
}

getStudentsBtn.addEventListener("click", getStudents);
addStudentForm.addEventListener("submit", addStudent);

studentsTableBody.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains("update-btn")) {
    updateStudent(id);
  }

  if (e.target.classList.contains("delete-btn")) {
    deleteStudent(id);
  }
});