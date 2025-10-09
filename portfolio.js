// === DOM MANIPULATION ===

// 1. Display today's date in the header
const header = document.querySelector("header");
const today = new Date();
const datePara = document.createElement("p");
datePara.textContent = `Today's Date: ${today.toDateString()}`;
datePara.style.textAlign = "center";
header.appendChild(datePara);

// 2. Toggle Dark/Light Mode
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "🌙 Toggle Dark Mode";
toggleBtn.style.marginTop = "10px";
toggleBtn.style.padding = "10px";
toggleBtn.style.borderRadius = "8px";
toggleBtn.style.border = "none";
toggleBtn.style.background = "#ff69b4";
toggleBtn.style.color = "white";
toggleBtn.style.cursor = "pointer";
header.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    document.body.style.background = "#1c1c1c";
    document.body.style.color = "white";
    toggleBtn.textContent = "☀️ Toggle Light Mode";
  } else {
    document.body.style.background = "#ffe6f0";
    document.body.style.color = "#000";
    toggleBtn.textContent = "🌙 Toggle Dark Mode";
  }
});

// === EVENT HANDLING ===

// 3. Hover event on project cards
const cards = document.querySelectorAll(".project-card");
cards.forEach(card => {
  card.addEventListener("mouseover", () => {
    card.style.background = "#ffd6e8";
  });
  card.addEventListener("mouseout", () => {
    card.style.background = "#ffe6f0";
  });
});

// 4. Click event to show/hide About section
const aboutSection = document.querySelector("#about");
const toggleAboutBtn = document.createElement("button");
toggleAboutBtn.textContent = "👁️ Show/Hide About Me";
toggleAboutBtn.style.display = "block";
toggleAboutBtn.style.margin = "20px auto";
toggleAboutBtn.style.padding = "10px 15px";
toggleAboutBtn.style.border = "none";
toggleAboutBtn.style.borderRadius = "8px";
toggleAboutBtn.style.background = "#ff69b4";
toggleAboutBtn.style.color = "white";
toggleAboutBtn.style.cursor = "pointer";
aboutSection.before(toggleAboutBtn);

toggleAboutBtn.addEventListener("click", () => {
  aboutSection.style.display =
    aboutSection.style.display === "none" ? "block" : "none";
});

// === FORM VALIDATION ===
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const message = document.querySelector("#message").value.trim();

  let emailInput = document.querySelector("#email");
  if (!emailInput) {
    emailInput = document.createElement("input");
    emailInput.id = "email";
    emailInput.placeholder = "Enter your email";
    emailInput.style.marginBottom = "10px";
    form.insertBefore(emailInput, document.querySelector("label[for='message']"));
  }

  const email = emailInput.value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields before submitting!");
    return;
  }

  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address!");
    return;
  }

  alert(`Thank you, ${name}! Your message has been sent successfully.`);
  form.reset();
});


