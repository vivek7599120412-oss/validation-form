// Simple form enhancement: client-side validation + friendly console logging
document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('#registrationForm');
  if (!form) return; // nothing to do on other pages

  form.addEventListener('submit', function (e) {
    // simple validation: check required fields
    const name = form.querySelector('#fullname');
    const email = form.querySelector('#email');

    if (!name.value.trim() || !email.value.trim()) {
      e.preventDefault();
      alert('Please fill in your name and email.');
      name.focus();
      return;
    }

    // allow form to submit (GET to secondpage.html)
    console.log('Registration submitted:', {
      fullname: name.value,
      email: email.value,
      age: form.querySelector('#age')?.value,
      gender: form.querySelector('#gender')?.value,
    });
  });
});
