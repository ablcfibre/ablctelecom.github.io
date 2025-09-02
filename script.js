function sendMail() {
  let parms = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
  };
  document.getElementById("message").addEventListener("onclick", function () {
    this.textContent = "✔️ Envoyé !";
    this.style.background = "linear-gradient(135deg, #28a745, #218838)";
  });
  emailjs
    .send("service_cxzziqi", "template_jq8y937", parms)
    .then(alert("Message envoyé!!"));

  l;
}
window.addEventListener("scroll", () => {
  console.log(window.scrollY);
  if (window.scrollY > 300) {
    navbar.style.top = "-60px";
  } else {
    navbar.style.top = 0;
  }
});
