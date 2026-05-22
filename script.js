// Lit content.json et injecte les valeurs dans le HTML.

async function loadContent() {
  const response = await fetch("content.json");
  const data = await response.json();

  document.getElementById("title").textContent = data.title;
  document.getElementById("subtitle").textContent = data.subtitle;

  const photo = document.getElementById("photo");
  photo.src = data.photo;
  photo.alt = data.photoAlt;

  document.getElementById("bio").textContent = data.bio;
  document.getElementById("services-title").textContent = data.servicesTitle;

  const list = document.getElementById("services-list");
  list.innerHTML = data.services.map(service => `
    <article class="service">
      <h3>${service.title}</h3>
      <p>${service.description}</p>
    </article>
  `).join("");

  const btn = document.getElementById("contact-btn");
  btn.textContent = data.contactLabel;
  btn.href = `mailto:${data.contactEmail}`;
}

loadContent();
