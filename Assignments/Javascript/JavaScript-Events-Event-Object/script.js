function showWelcome() {
  alert("Welcome to RICR! Have a great learning experience.");
}

function showReminder() {
  alert(
    "Reminder: Attend your classes regularly and complete your assignments on time.",
  );
}

/* ----------------------------------------------------------------------- */

function changeText() {
  document.getElementById("course1").innerHTML = "Welcome to Java Programming!";
}

function restoreText() {
  document.getElementById("course1").innerHTML = "Java Programming";
}

function showMessage() {
  alert("You selected the Web Development Course!");
}

function whatDo() {
    alert("You have to double-click on the text!");
}