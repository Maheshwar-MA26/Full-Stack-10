
// Assignment 1: Live Student Information Preview

let studentName = document.getElementById("studentName");
let courseName = document.getElementById("courseName");

// The input event updates the preview whenever the user types.
if (studentName && courseName) {

    studentName.addEventListener("input", function() {
        document.getElementById("namePreview").innerHTML =
            studentName.value;
    });

    courseName.addEventListener("input", function() {
        document.getElementById("coursePreview").innerHTML =
            courseName.value;
    });

}


// Assignment 2: Course Enrollment Form

let form = document.getElementById("enrollmentForm");

if (form) {

    // The submit event runs when the user submits the form.
    form.addEventListener("submit", function(event) {

        // Prevents the page from reloading after submission.
        event.preventDefault();

        document.getElementById("message").innerHTML =
            "Enrollment form submitted!";

    });

}
