// SIGNUP FORM VALIDATION
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    // Username
    const username = document.getElementById("username");
    if (username.value.trim().length < 3) {
      username.classList.add("is-invalid");
      valid = false;
    } else {
      username.classList.remove("is-invalid");
      username.classList.add("is-valid");
    }

    // Email
    const email = document.getElementById("email");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
      email.classList.add("is-invalid");
      valid = false;
    } else {
      email.classList.remove("is-invalid");
      email.classList.add("is-valid");
    }

    // Password
    const password = document.getElementById("password");
    
    if (password.value.length < 6) {
      password.classList.add("is-invalid");
    
      valid = false;
    } else {
      password.classList.remove("is-invalid");
      password.classList.add("is-valid");
    }



    // Confirm Password
    const confirmPassword = document.getElementById("confirmPassword");
    if (confirmPassword.value !== password.value || confirmPassword.value === "") {
      confirmPassword.classList.add("is-invalid");
      valid = false;
    } else {
      confirmPassword.classList.remove("is-invalid");
      confirmPassword.classList.add("is-valid");
    }

     const terms = document.getElementById("terms");
    if (!terms.checked) {
      terms.classList.add("is-invalid");
      valid = false;
    } else {
      terms.classList.remove("is-invalid");
      terms.classList.add("is-valid");
    }

    if (valid) {
      window.location.href = "login.html";
    }
  });

  // Cancel button
  document.getElementById("cancelBtn").addEventListener("click", function () {
    signupForm.reset();
    const inputs = document.querySelectorAll(".form-control");
    inputs.forEach(input => {
      input.classList.remove("is-valid", "is-invalid");
    });
  });
}

// LOGIN FORM VALIDATION
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    // Email
    const email = document.getElementById("loginEmail");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
      email.classList.add("is-invalid");
      valid = false;
    } else {
      email.classList.remove("is-invalid");
      email.classList.add("is-valid");
    }

    // Password
    const password = document.getElementById("loginPassword");
    if (password.value.length < 6) {
      password.classList.add("is-invalid");
      valid = false;
    } else {
      password.classList.remove("is-invalid");
      password.classList.add("is-valid");
    }



if (valid) {
  window.location.href = "success.html"; 
}


  });

  
  
}
