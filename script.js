document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('signupForm');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');

  form.addEventListener('submit', function (event) {
    // Check password match
    if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity('Passwords do not match');
    } else {
      confirmPassword.setCustomValidity('');
    }

    // Prevent invalid submission
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault(); // stop default action
      window.location.href = "page.html"; // ✅ redirect to success page
    }

    form.classList.add('was-validated');
  }, false);
});