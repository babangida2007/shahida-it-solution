function selectService(serviceName) {
    const serviceSelect = document.getElementById("service");

    if (serviceSelect) {
        serviceSelect.value = serviceName;
    }
}

function sendToWhatsApp(event) {
    event.preventDefault();

    const form = event.target;

    const name = form.querySelector('input[placeholder="Your Full Name"]').value.trim();
    const email = form.querySelector('input[placeholder="Your Email Address"]').value.trim();
    const phone = form.querySelector('input[placeholder="Your Phone Number"]').value.trim();
    const service = form.querySelector("#service").value;
    const message = form.querySelector("textarea").value.trim();

    const whatsappNumber = "2349011144515";

    const text =
        "Hello Shahida IT Solution Ltd!\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Service Needed: " + service + "\n\n" +
        "Message: " + message;

    const whatsappURL =
        "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);

    window.open(whatsappURL, "_blank");
}
