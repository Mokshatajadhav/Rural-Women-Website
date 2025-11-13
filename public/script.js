// 🌸 Mahila Udyog Portal - Bilingual + Expandable Script

let currentLang = "en";

// Load data for skills, schemes, and ideas
document.addEventListener("DOMContentLoaded", () => {
  loadAllData();

  const langBtn = document.getElementById("langBtn");
  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "mr" : "en";
    langBtn.textContent = currentLang === "en" ? "मराठी" : "English";
    updateStaticText();
    loadAllData();
  });

  updateStaticText();
});

// Function to load all sections
function loadAllData() {
  loadData("/api/skills", "#skills-container");
  loadData("/api/schemes", "#schemes-container");
  loadData("/api/ideas", "#ideas-container");
}

// Fetch and display data dynamically
async function loadData(url, containerId) {
  const container = document.querySelector(containerId);
  container.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(url);
    const data = await res.json();

    container.innerHTML = data
      .map(
        (item, index) => `
        <div class="card" data-index="${index}">
          <h3>${item[`${currentLang}_title`]}</h3>
          <p class="desc" style="display:none;">${item[`${currentLang}_description`]}</p>
        </div>`
      )
      .join("");

    const cards = container.querySelectorAll(".card");
    cards.forEach((card) => {
      const desc = card.querySelector(".desc");
      card.addEventListener("click", () => {
        const isVisible = desc.style.display === "block";
        document
          .querySelectorAll(`${containerId} .desc`)
          .forEach((d) => (d.style.display = "none"));
        desc.style.display = isVisible ? "none" : "block";
      });
    });
  } catch (err) {
    container.innerHTML = "<p style='color:red;'>❌ Failed to load data.</p>";
  }
}

// 🌍 Update static text for both languages
function updateStaticText() {
  if (currentLang === "en") {
    // Navigation
    document.getElementById("nav-skills").textContent = "Digital Skills";
    document.getElementById("nav-schemes").textContent = "Schemes";
    document.getElementById("nav-ideas").textContent = "Business Ideas";
    document.getElementById("nav-contact").textContent = "Contact";

    // Hero
    document.getElementById("hero-title").textContent = "Learn • Earn • Empower";
    document.getElementById("hero-text").textContent =
      "Digital skills and entrepreneurship for rural women in Maharashtra";

    // Section Titles
    document.getElementById("skills-title").textContent = "Digital Skills";
    document.getElementById("schemes-title").textContent = "Government Schemes";
    document.getElementById("ideas-title").textContent = "Business Ideas";
    document.getElementById("contact-title").textContent = "Contact Us";

    // Contact Form
    document.getElementById("name").placeholder = "Your Name";
    document.getElementById("email").placeholder = "Your Email";
    document.getElementById("message").placeholder = "Your Message";
    document.getElementById("submit-btn").textContent = "Send";

    // Footer
    document.getElementById("footer-text").textContent =
      "© 2025 Mahila Udyog Portal | Empowering Rural Women";
  } else {
    // Navigation
    document.getElementById("nav-skills").textContent = "डिजिटल कौशल्ये";
    document.getElementById("nav-schemes").textContent = "योजना";
    document.getElementById("nav-ideas").textContent = "व्यवसाय कल्पना";
    document.getElementById("nav-contact").textContent = "संपर्क";

    // Hero
    document.getElementById("hero-title").textContent = "शिका • कमवा • सशक्त व्हा";
    document.getElementById("hero-text").textContent =
      "महाराष्ट्रातील ग्रामीण महिलांसाठी डिजिटल कौशल्ये आणि उद्योजकता";

    // Section Titles
    document.getElementById("skills-title").textContent = "डिजिटल कौशल्ये";
    document.getElementById("schemes-title").textContent = "शासकीय योजना";
    document.getElementById("ideas-title").textContent = "व्यवसाय कल्पना";
    document.getElementById("contact-title").textContent = "संपर्क करा";

    // Contact Form
    document.getElementById("name").placeholder = "तुमचे नाव";
    document.getElementById("email").placeholder = "तुमचा ईमेल";
    document.getElementById("message").placeholder = "तुमचा संदेश";
    document.getElementById("submit-btn").textContent = "पाठवा";

    // Footer
    document.getElementById("footer-text").textContent =
      "© 2025 महिला उद्योग पोर्टल | ग्रामीण महिलांना सशक्त बनवत आहे";
  }
}
