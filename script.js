// Image Slider
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlides() {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
  });
  slides[index].classList.add("active");
  index = (index + 1) % slides.length;
}
setInterval(showSlides, 3000);

// Contact Form Validation
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMessage = document.getElementById("formMessage");

  if (name && email && message) {
    formMessage.textContent = "Thank you for contacting us!";
    formMessage.style.color = "green";
    this.reset();
  } else {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.style.color = "red";
  }
});
