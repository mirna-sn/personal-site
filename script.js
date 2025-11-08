var clickCount = 0;
const themeButton = document.getElementById("theme-btn");

//  Call handleInput on mouse click
document.getElementById("button").addEventListener("click", handleInput);

//  Call handleInput on pressing "Enter"
document
  .getElementById("userInput")
  .addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      handleInput();
    }
  });

// Switch background color
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "Light Mode";
  } else {
    themeButton.textContent = "Dark Mode";
  }
});

// Function to handle the input
function handleInput() {
  var userInput = document.getElementById("userInput").value.trim();

  const checkedName = validateAndCapitalize(userInput);
  greetUser(checkedName);
}

// Function to validate input and capitalize the first letter
function validateAndCapitalize(input) {
  if (typeof input !== "string" || input.length === 0) {
    return false;
  } else {
    return input.charAt(0).toUpperCase() + input.slice(1);
  }
}

// Function to take user input and display greeting
function greetUser(userName) {
  const greeting = document.getElementById("greeting");
  const counter = document.getElementById("counter");

  if (userName === false) {
    greeting.innerHTML = `<p>Please enter your name first 🤭</p>`;
  } else {
    clickCount++;
    greeting.innerHTML = `
        <h4>Hello, <span class="username">${userName}</span>!🌸</h4>
        `;
    if (clickCount === 1) {
      counter.innerHTML = `<p>I have greeted you 1 time!</p>`;
    } else {
      counter.innerHTML = `<p>I have greeted you ${clickCount} times!</p>`;
    }
  }
}
