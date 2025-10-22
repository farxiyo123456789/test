const correctUsername = "farta";
const correctPassword = "123456";

const form = document.getElementById("form");
const closeBtn = document.getElementById("close");

let tries = 0;
const maxTries = 3;

// Login handler
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    message.textContent = "Fadlan buuxi username iyo password.";
    return;
  }

  if (username !== correctUsername) {
    message.textContent = "Username-ka waa khaldan.";
    return;
  }

  let success = false;

  do {
    if (password === correctPassword) {
      message.style.color = "green";
      message.textContent = "Soo dhowow " + username + "! Login waa guuleystay.";
      form.reset();
      tries = 0; // Reset attempts on success
      return;
    } else {
      tries++;
      if (tries >= maxTries) {
        message.textContent = "Waxaad qaldaysay password-ka 3 jeer. Login waa la xiray.";
        form.querySelector('button[type="submit"]').disabled = true;
        document.getElementById("username").disabled = true;
        document.getElementById("password").disabled = true;
        return;
      } else {
        message.textContent = `Password waa khaldan. Waxaad isku dayday ${tries}/${maxTries}.`;
      }
    }
  } while (!success && tries < maxTries);
});

// Close button
closeBtn.addEventListener("click", function () {
  message.textContent = "Login waa la xiray.";
  form.reset();
});
