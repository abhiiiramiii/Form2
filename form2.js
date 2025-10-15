function checkDetails(event) {
    // Prevent the form from submitting automatically
    event.preventDefault();

    const Nname = document.getElementById('Name').value.trim();
    const PhnNum = document.getElementById('PhnNum').value.trim();
    const Mailid = document.getElementById('mailid').value.trim();
    const Loc = document.getElementById('loc').value.trim();
    const warning = document.getElementById('warning');
    const form = document.getElementById('formbody');

    // Check for empty fields
    if (!Nname || !PhnNum || !Mailid || !Loc) {
        warning.innerHTML = "⚠️ Please enter all the details before submitting.";
        warning.style.color = "#ff4b4b";
    } else {
        warning.innerHTML = "✅ Form submitted successfully!";
        warning.style.color = "limegreen";

        // Clear the form fields
        form.reset();

        // Remove the message after 3 seconds
        setTimeout(() => {
            warning.innerHTML = "";
        }, 3000);
    }
}
