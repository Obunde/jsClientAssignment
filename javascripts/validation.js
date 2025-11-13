document.addEventListener("DOMContentLoaded", function emailValidation() {
  const email = document.getElementById('email');
  const confirmationEmail = document.getElementById('email_confirm');   
  let errorRow = null;

  // Listen to both input and paste events
  confirmationEmail.addEventListener('input', handleInputPaste);
  confirmationEmail.addEventListener('paste', handleInputPaste);

  function handleInputPaste(e) {
    // Use setTimeout to ensure pasted content is reflected
    setTimeout(() => {
      let match = email.value === confirmationEmail.value;

      if (!match) {
        if (!errorRow) {
          // Create the error row
          errorRow = document.createElement('tr');
          errorRow.className = 'error_row';

          const td = document.createElement('td');
          td.colSpan = 2;
          td.className = 'alert';
          td.textContent = 'Email does not match';

          errorRow.appendChild(td);

          // Insert after the last contact_line row
          const contactLines = document.querySelectorAll('.contact_line');
          const lastContactLine = contactLines[contactLines.length - 1];
          lastContactLine.parentNode.insertBefore(errorRow, lastContactLine.nextSibling);

          // Add the styling class to input
          confirmationEmail.classList.add('alert_confirmation');
        }
      } else {
        if (errorRow || match) {
          if (errorRow) {
            errorRow.remove();
            errorRow = null;
          }
          confirmationEmail.classList.remove('alert_confirmation');
        }
      }
    }, 0);
  }
});
