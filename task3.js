 const form = document.getElementById("myForm");
      const username = document.getElementById("username");
      const email = document.getElementById("email");
      const password = document.getElementById("password");
      const confirmPassword = document.getElementById("confirmPassword");
      const gender = document.getElementsByName("gender");

      const courses = document.getElementsByName("course");

      const usernameError = document.getElementById("usernameError");
      const emailError = document.getElementById("emailError");
      const passwordError = document.getElementById("passwordError");
      const confirmPasswordError = document.getElementById(
        "confirmPasswordError"
      );
      const genderError = document.getElementById("genderError");
      const coursesError = document.getElementById("coursesError");

      setTimeout(() => {
        if (
          !username.value &&
          !email.value &&
          !password.value &&
          !confirmPassword.value
        ) {
          alert("You must enter data");
        }
      }, 3000);

      form.addEventListener("submit", function (e) {
        let isValid = true;

        const usernameRegex = /^[A-Za-z ]+$/;
        if (!username.value.trim()) {
          usernameError.textContent = "Name cannot be empty";
          isValid = false;
        } else if (!usernameRegex.test(username.value)) {
          usernameError.textContent = "Only letters and spaces allowed";
          isValid = false;
        } else {
          usernameError.textContent = "";
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email.value)) {
          emailError.textContent = "Invalid email format";
          isValid = false;
        } else {
          emailError.textContent = "";
        }

        if (password.value.length < 4 || password.value.length > 12) {
          passwordError.textContent = "Password must be 4-12 characters";
          isValid = false;
        } else if (password.value.includes(" ")) {
          passwordError.textContent = "Password cannot contain spaces";
          isValid = false;
        } else {
          passwordError.textContent = "";
        }

        if (password.value !== confirmPassword.value) {
          confirmPasswordError.textContent = "Passwords do not match";
          isValid = false;
        } else {
          confirmPasswordError.textContent = "";
        }

        let genderSelected = false;
        gender.forEach((g) => {
          if (g.checked) genderSelected = true;
        });
        if (!genderSelected) {
          genderError.textContent = "Please select your gender";
          isValid = false;
        } else {
          genderError.textContent = "";
        }

        let selected = 0;
        courses.forEach((c) => {
          if (c.checked) selected++;
        });
        if (selected < 2) {
          coursesError.textContent = "Select at least 2 courses";
          isValid = false;
        } else {
          coursesError.textContent = "";
        }

        if (!isValid) {
          e.preventDefault();
        }
      });