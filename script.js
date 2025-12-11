function showAlert(page) {
  alert("Button clicked on " + page + " page!");
}

function handleContactSubmit(event) {
  event.preventDefault(); // stop page reload
  const form = event.target;

  // Just read values, do not change DOM
  const name = form.name.value;
  const email = form.email.value;

  alert("Thanks, " + name + "! Your message has been recorded for " + email + ".");
  form.reset();
}