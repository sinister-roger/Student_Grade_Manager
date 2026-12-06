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

  if (userData === "" || userCourse === "" || userGrade === "") {
    return;
  } else {
    const row = document.createElement("tr");
    const info_name = document.createElement("td");
    const info_course = document.createElement("td");
    const info_grade = document.createElement("td");
    const operation = document.createElement("td");
    const edit_btn = document.createElement("button");
    const delete_btn = document.createElement("button");

    info_name.textContent = userData;
    info_course.textContent = userCourse;
    info_grade.textContent = userGrade;

    edit_btn.textContent = "Edit";
    delete_btn.textContent = "Delete";

    student_list.appendChild(row);

    row.appendChild(info_name);
    row.appendChild(info_course);
    row.appendChild(info_grade);
    row.appendChild(operation);

    operation.appendChild(edit_btn);
    operation.appendChild(delete_btn);

    delete_btn.addEventListener("click", () => {
      row.remove();
    });
  }
});

buttonCancel.addEventListener("click", () => {
  userName.value = "";
  course.value = "";
  grade.value = "";
});
