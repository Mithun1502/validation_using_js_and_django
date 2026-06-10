document
  .getElementById("signupForm")
  .addEventListener("submit", function (e) {

    let isValid = true;

    let username = document.getElementById("username").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirm_password").value;

    let usernameError = document.getElementById("usernameError");
    let mobileError = document.getElementById("mobileError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let confirmPasswordError = document.getElementById("confirmPasswordError");

    usernameError.innerHTML = "";
    mobileError.innerHTML = "";
    emailError.innerHTML = "";
    passwordError.innerHTML = "";
    confirmPasswordError.innerHTML = "";


    let usernameRegex = /^[A-Za-z]+$/;

    if (username === "") {

      usernameError.innerHTML = "Username is required";
      isValid = false;

    } else if (username.length < 3) {

      usernameError.innerHTML =
        "Username must contain at least 3 characters";
      isValid = false;

    } else if (username.length > 20) {

      usernameError.innerHTML =
        "Username must not exceed 20 characters";
      isValid = false;

    } else if (!usernameRegex.test(username)) {

      usernameError.innerHTML =
        "Only letters allowed";
      isValid = false;
    }

    let mobileRegex = /^[6-9][0-9]{9}$/;

    if (mobile === "") {

      mobileError.innerHTML = "Mobile number is required";
      isValid = false;

    } else if (!/^\d+$/.test(mobile)) {

      mobileError.innerHTML =
        "Mobile number must contain only digits";
      isValid = false;

    } else if (mobile.length !== 10) {

      mobileError.innerHTML =
        "Mobile number must contain exactly 10 digits";
      isValid = false;

    } else if (!mobileRegex.test(mobile)) {

      mobileError.innerHTML =
        "Mobile number must start with 6, 7, 8 or 9";
      isValid = false;
    }


    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

      emailError.innerHTML = "Email is required";
      isValid = false;

    } else if (!emailRegex.test(email)) {

      emailError.innerHTML = "Enter a valid email address";
      isValid = false;
    }



    if (password === "") {

      passwordError.innerHTML = "Password is required";
      isValid = false;

    } else if (password.length < 8) {

      passwordError.innerHTML =
        "Password must contain at least 8 characters";
      isValid = false;

    } else if (!/[A-Z]/.test(password)) {

      passwordError.innerHTML =
        "Password must contain at least one uppercase letter";
      isValid = false;

    } else if (!/[a-z]/.test(password)) {

      passwordError.innerHTML =
        "Password must contain at least one lowercase letter";
      isValid = false;

    } else if (!/[0-9]/.test(password)) {

      passwordError.innerHTML =
        "Password must contain at least one number";
      isValid = false;

    } else if (!/[@#$%^&*!]/.test(password)) {

      passwordError.innerHTML =
        "Password must contain at least one special character";
      isValid = false;
    }



    if (confirmPassword === "") {

      confirmPasswordError.innerHTML =
        "Confirm password is required";
      isValid = false;

    } else if (password !== confirmPassword) {

      confirmPasswordError.innerHTML =
        "Passwords do not match";
      isValid = false;
    }

    if (!isValid) {
      e.preventDefault();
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


function toggleConfirmPassword() {

  let confirmPassword =
    document.getElementById("confirm_password");

  if (confirmPassword.type === "password") {

    confirmPassword.type = "text";

  } else {

    confirmPassword.type = "password";

  }
}