const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("status-message");

form.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const nameValue = document.getElementById("name").value.trim();

    statusMessage.textContent = "Message sent! Thank you for contacting us.";
    statusMessage.style.color = "black";
    form.reset(); 
});
