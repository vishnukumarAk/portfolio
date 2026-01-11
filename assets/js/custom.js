const form = document.getElementById("contactForm");

// Run validation when user submits form
form.addEventListener("submit", function (event) {

  // Stop default submit first
  event.preventDefault();

     const name = document.getElementById("name").value.trim();
     const email = document.getElementById("email").value.trim();
     const subject = document.getElementById("subject").value.trim();
     const message = document.getElementById("message").value.trim();

  // Name: only letters & spaces
  const nameRegex = /^[A-Za-z\s]+$/;

  if (name === "") {
    alert("Name cannot be empty");
    return;
  }

  if (!nameRegex.test(name)) {
    alert("Name should contain only letters");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    alert("Email cannot be empty");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Enter a valid email address");
    return;
  }

  // Subject validation
  if (subject.length < 3) {
    alert("Subject must be at least 3 characters");
    return;
  }

  // Message validation
  if (message.length < 10) {
    alert("Message must be at least 10 characters");
    return;
  }

  // ✅ If validation passes → submit form
  form.submit();
});