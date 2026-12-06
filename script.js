const userName = document.querySelector("#username");
const course = document.querySelector("#course");
const grade = document.querySelector("#grade");
const buttonAdd = document.querySelector("#button_add");
const buttonCancel = document.querySelector("#button_cancel");

const student_list = document.querySelector("#student_list");
const averageValue = document.querySelector("#average_value");

let userData;
let userCourse;
let userGrade;

const students = [];

function calculateAverage() {
  let total = 0;
  for (const student of students) {
    total += student.grade;
  }

  if (students.length === 0) {
    return 0;
  }
  let average = total / students.length;
  return average.toFixed(2);
}

function displayAverage() {
  averageValue.textContent = calculateAverage();
}

buttonAdd.addEventListener("click", () => {
  userData = userName.value.trim();
  userCourse = course.value.trim();
  userGrade = grade.value.trim();

  userName.value = "";
  course.value = "";
  grade.value = "";

  //stopping user to create empty row
  if (userData === "" || userCourse === "" || userGrade === "") {
    return;
  } else {
    //collecting data for further manipulation;
    const student = {
      name: userData,
      course: userCourse,
      grade: Number(userGrade),
    };
    students.push(student);

    displayAverage();
    console.log(calculateAverage());
    console.log(students);

    //dynamic table element
    const row = document.createElement("tr");
    row.classList.add("student_row");

    const info_name = document.createElement("td");
    info_name.classList.add("student_name");

    const info_course = document.createElement("td");
    info_course.classList.add("student_course");

    const info_grade = document.createElement("td");
    info_grade.classList.add("student_grade");

    const operation = document.createElement("td");
    operation.classList.add("operation");

    const edit_btn = document.createElement("button");
    edit_btn.classList.add("edit_btn", "button");

    const delete_btn = document.createElement("button");
    delete_btn.classList.add("delete_btn", "button");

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
      const index = students.indexOf(student);
      students.splice(index, 1);
      displayAverage();
      row.remove();
      console.log(calculateAverage());
      console.log(students);
    });

    ///logic for the edit button
    let isEditing = false;
    edit_btn.addEventListener("click", () => {
      if (isEditing) {
        return;
      }
      isEditing = true;

      const correctionName = document.createElement("input");
      const correctionCourse = document.createElement("input");
      const correctionGrade = document.createElement("input");
      const save_btn = document.createElement("button");
      save_btn.classList.add("save_btn", "button");

      // input should be there for the user to see
      correctionName.value = info_name.textContent;
      correctionCourse.value = info_course.textContent;
      correctionGrade.value = info_grade.textContent;

      //reseting value
      info_name.textContent = "";
      info_course.textContent = "";
      info_grade.textContent = "";

      info_name.appendChild(correctionName);
      info_course.appendChild(correctionCourse);
      info_grade.appendChild(correctionGrade);

      save_btn.textContent = "save";
      operation.appendChild(save_btn);

      //Save button logic
      save_btn.addEventListener("click", () => {
        if (
          correctionName.value.trim() === "" ||
          correctionCourse.value.trim() === "" ||
          correctionGrade.value.trim() === ""
        ) {
          return;
        }
        info_name.textContent = correctionName.value.trim();
        info_course.textContent = correctionCourse.value.trim();
        info_grade.textContent = correctionGrade.value.trim();

        save_btn.remove();

        isEditing = false;

        //updating data

        student.name = correctionName.value.trim();
        student.course = correctionCourse.value.trim();
        student.grade = Number(correctionGrade.value);

        displayAverage();
        console.log(calculateAverage());
        console.log(students);
      });
    });
  }
});

buttonCancel.addEventListener("click", () => {
  userName.value = "";
  course.value = "";
  grade.value = "";
});
