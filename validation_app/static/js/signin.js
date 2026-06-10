document
  .getElementById("signinForm")
  .addEventListener("submit", function (e) {

    let isValid = true;

    let username =
      document.getElementById("username").value.trim();

    let password =
      document.getElementById("password").value;

    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";

    if (username === "") {

      document.getElementById("usernameError").innerHTML =
        "Username is required";

      isValid = false;
    }

    if (password === "") {

      document.getElementById("passwordError").innerHTML =
        "Password is required";

      isValid = false;
    }

    if (!isValid) {

      e.preventDefault();
      return;
    }

  });
function togglePassword() {

  let password =
    document.getElementById("password");

  if (password.type === "password") {

    password.type = "text";

  } else {

    password.type = "password";

  }
}
