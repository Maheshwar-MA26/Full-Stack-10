async function getJoke() {
  try {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any");

    const data = await response.json();

    console.log(data);

    if (data.type === "single") {
      document.getElementById("setup").innerText = data.joke;

      document.getElementById("delivery").innerText = "";
    } else {
      document.getElementById("setup").innerText = data.setup;

      document.getElementById("delivery").innerText = data.delivery;
    }
  } catch (error) {
    console.log("Error:", error);
  }
}

document.getElementById("jokeBtn").addEventListener("click", getJoke);
