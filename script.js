const ageGate = document.getElementById("age-gate");
const app = document.getElementById("app");
const enterBtn = document.getElementById("enter-btn");
const exitBtn = document.getElementById("exit-btn");

if (sessionStorage.getItem("watermelonVerified") === "true") {
  ageGate.hidden = true;
  app.hidden = false;
}

enterBtn.addEventListener("click", () => {
  sessionStorage.setItem("watermelonVerified", "true");
  ageGate.hidden = true;
  app.hidden = false;
});

exitBtn.addEventListener("click", () => {
  window.location.href = "https://www.google.com";
});

// Category Filter Logic
const pills = document.querySelectorAll(".pill");
const cards = document.querySelectorAll(".card");

pills.forEach(pill => {
  pill.addEventListener("click", () => {
    pills.forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    const cat = pill.dataset.cat;

    cards.forEach(card => {
      card.style.display = (cat === "all" || card.dataset.category === cat) ? "block" : "none";
    });
  });
});

// Live Search Filter
const searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(term) ? "block" : "none";
  });
});

// Card Preview Modal
const previewModal = document.getElementById("preview-modal");
const previewTitle = document.getElementById("preview-title");
const previewDesc = document.getElementById("preview-desc");

cards.forEach(card => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3").innerText;
    const desc = card.querySelector("p").innerText;
    openPreview(title, desc);
  });
});

function openPreview(title, desc) {
  previewTitle.innerText = title;
  previewDesc.innerText = desc;
  previewModal.hidden = false;
}

function closePreview() {
  previewModal.hidden = true;
}
