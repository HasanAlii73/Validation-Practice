const email = document.getElementById('email')
const postalCode = document.getElementById('postalCode')
const password = document.getElementById('password')
const confirmPassword = document.getElementById('confirmPassword')

email.addEventListener('input', (event) => {
    if(email.validity.typeMismatch) {
        email.setCustomValidity('I am expecting an e-mail address!')
    }
    else{
        email.setCustomValidity('')
    }
})
password.addEventListener('input', (event) => {
    if(password.value.length < 8) {
        password.setCustomValidity('Password must be at least 8 characters long!')
    }
    else{
        password.setCustomValidity('')
    }
})
confirmPassword.addEventListener('input', (event) => {
    if(confirmPassword.value !== password.value) {
        confirmPassword.setCustomValidity('Passwords do not match!')
    }
    else{
        confirmPassword.setCustomValidity('')
    }
})
function checkPostalCode() {
  // For each country, defines the pattern that the postal code has to follow
  const constraints = {
    ch: [
      "^(CH-)?\\d{4}$",
      "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    fr: [
      "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    de: [
      "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ],
    nl: [
      "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
      "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    ],
  };

  // Read the country id
  const country = document.getElementById("country").value;

  // Get the NPA field
  const postalCodeField = document.getElementById("postalCode");

  // Build the constraint checker
  const constraint = new RegExp(constraints[country][0], "");
  console.log(constraint);

  // Check it!
  if (constraint.test(postalCodeField.value)) {
    // The postal code follows the constraint, we use the ConstraintAPI to tell it
    postalCodeField.setCustomValidity("");
  } else {
    // The postal code doesn't follow the constraint, we use the ConstraintAPI to
    // give a message about the format required for this country
    postalCodeField.setCustomValidity(constraints[country][1]);
  }
}
window.onload = () => {
    document.getElementById('country').onchange = checkPostalCode
    document.getElementById('postalCode').oninput = checkPostalCode
}