const userName = document.querySelector("#username");
const course = document.querySelector("#course");
const grade = document.querySelector("#grade");
const buttonAdd = document.querySelector("#button_add");
const buttonCancel = document.querySelector("#button_cancel");
const para = document.querySelector("p");
const student_list = document.querySelector("#student_list");

let userData;
let userCourse;
let userGrade;

buttonAdd.addEventListener("click", () => {
  userData = userName.value;
  userCourse = course.value;
  userGrade = grade.value;

  userName.value = "";
  course.value = "";
  grade.value = "";

  const row = document.createElement("tr");
  let info_name = document.createElement("td");
  let info_course = document.createElement("td");
  let info_grade = document.createElement("td");

  info_name.textContent = userData;
  info_course.textContent = userCourse;
  info_grade.textContent = userGrade;

  row.appendChild(info_name);
  row.appendChild(info_course);
  row.appendChild(info_grade);

  student_list.appendChild(row);
});

buttonCancel.addEventListener("click", () => {
  userName.value = "";
  course.value = "";
  grade.value = "";
});
