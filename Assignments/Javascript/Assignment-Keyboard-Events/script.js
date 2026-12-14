
// Student Keyboard Activity (Assignment 1)

let keyboardInput = document.getElementById("keyboardInput");

if (keyboardInput) {

    keyboardInput.onkeydown = function() {
        document.getElementById("pressMessage").innerHTML =
            "A key was pressed!";
    };

    keyboardInput.onkeyup = function() {
        document.getElementById("releaseMessage").innerHTML =
            "The key was released!";
    };

}


// RICR Course Portal (Assignment 2)

let courseInput = document.getElementById("courseInput");

if (courseInput) {

    courseInput.onkeydown = function() {
        document.getElementById("keydownStatus").innerHTML =
            "A key was pressed!";
    };

    courseInput.onkeyup = function() {
        document.getElementById("keyupStatus").innerHTML =
            "The key was released!";
    };

}
