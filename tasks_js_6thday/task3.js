      let form = document.getElementById("myForm");
      let username = document.getElementById("username");
      let email = document.getElementById("email");
      let password = document.getElementById("password");
      let confirmPassword = document.getElementById("confirmPassword");
      let gender = document.getElementsByName("gender");
      let courses = document.getElementsByName("course");

      let usernameError = document.getElementById("usernameError");
      let emailError = document.getElementById("emailError");
      let passwordError = document.getElementById("passwordError");
      let confirmPasswordError = document.getElementById(
           "confirmPasswordError"
           );
      let genderError = document.getElementById("genderError");
      let coursesError = document.getElementById("coursesError");

      setTimeout(() => {
        if (
          !username.value &&
          !email.value &&
          !password.value &&
          !confirmPassword.value
        ) {
          alert("You must enter data");
        }
      }, 10000);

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

        }else{
          alert("Your Data Has Been Successfuly Submited ")
        }
        
      });