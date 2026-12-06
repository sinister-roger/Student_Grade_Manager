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
  //stopping user to create empty row
  if (userData === "" || userCourse === "" || userGrade === "") {
    return;
  } else {
    //dynamic table element
    const row = document.createElement("tr");
    const info_name = document.createElement("td");
    const info_course = document.createElement("td");
    const info_grade = document.createElement("td");
    const operation = document.createElement("td");
    const edit_btn = document.createElement("button");
    const delete_btn = document.createElement("button");

    //dynamically append info to the table
    info_name.textContent = userData;
    info_course.textContent = userCourse;
    info_grade.textContent = userGrade;

    edit_btn.textContent = "Edit";
    delete_btn.textContent = "Delete";

    //append the data to the web
    student_list.appendChild(row);

    row.appendChild(info_name);
    row.appendChild(info_course);
    row.appendChild(info_grade);
    row.appendChild(operation);

    operation.appendChild(edit_btn);
    operation.appendChild(delete_btn);

    //logic for the delete button
    delete_btn.addEventListener("click", () => {
      row.remove();
    });

    ///logic for the edit button
    edit_btn.addEventListener("click", () => {
      const correctionName = document.createElement("input");
      const correctionCourse = document.createElement("input");
      const correctionGrade = document.createElement("input");
      const save_btn = document.createElement("button");
      // input should be there for the user to see
      correctionName.value = info_name.textContent;
      correctionCourse.value = info_course.textContent;
      correctionGrade.value = info_grade.textContent;
      //reseting value
      info_name.textContent = "";
      info_course.textContent = "";
      info_grade.textContent = "";

      save_btn.textContent = "save";

      info_name.appendChild(correctionName);
      info_course.appendChild(correctionCourse);
      info_grade.appendChild(correctionGrade);
      operation.appendChild(save_btn);

      save_btn.addEventListener("click", () => {
        info_name.textContent = correctionName.value;
        info_course.textContent = correctionCourse.value;
        info_grade.textContent = correctionGrade.value;
        save_btn.remove();
      });
    });
  }
});

buttonCancel.addEventListener("click", () => {
  userName.value = "";
  course.value = "";
  grade.value = "";
});
