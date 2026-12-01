function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }
  if (login === "ivanov" && password === "student123") {
    return "Добро пожаловать!";
  }
  return "Неверный логин или пароль";
}

const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
  { subject: "Компьютерные сети", semester: 3, grade: 3 },
  { subject: "Теория вероятностей", semester: 2, grade: 5 },
];

function getGradesBySemester(grades, semester) {
  return grades.filter((item) => item.semester === semester);
}

function getAverageGrade(grades) {
  const sum = grades.reduce((acc, item) => acc + item.grade, 0);
  return sum / grades.length;
}

function getAverageGradeBySemester(grades, semester) {
  const filtered = getGradesBySemester(grades, semester);
  if (filtered.length === 0) return 0;
  const sum = filtered.reduce((acc, item) => acc + item.grade, 0);
  return sum / filtered.length;
}

function getBestSubject(grades) {
  return grades.reduce((best, item) =>
    item.grade > best.grade ? item : best
  );
}

console.log("=== validateLogin ===");
console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));

console.log("=== grades ===");
console.log(grades);

console.log("=== getGradesBySemester(3) ===");
console.log(getGradesBySemester(grades, 3));

console.log("=== getAverageGrade ===");
console.log(getAverageGrade(grades));

console.log("=== getAverageGradeBySemester(3) ===");
console.log(getAverageGradeBySemester(grades, 3));

console.log("=== getBestSubject ===");
console.log(getBestSubject(grades));

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const loginInput = document.querySelector("#login");
    const pwdInput = document.querySelector("#pwd");
    const login = loginInput.value;
    const password = pwdInput.value;

    loginInput.classList.remove("input--error");
    pwdInput.classList.remove("input--error");

    if (login === "") loginInput.classList.add("input--error");
    if (password === "") pwdInput.classList.add("input--error");

    const resultText = validateLogin(login, password);
    message.textContent = resultText;

    const isSuccess = login === "ivanov" && password === "student123";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
  });
}

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("is-active"));
    tabPanels.forEach((p) => p.classList.add("is-hidden"));
    btn.classList.add("is-active");
    document.querySelector(btn.dataset.target).classList.remove("is-hidden");
  });
});

const list = document.querySelector("#grades-list");
if (list) {
  grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade}`;
    list.appendChild(item);
  });
}