
function hideAllSections() {
  ["home-section", "video-section", "scholar-videos-section"].forEach(id => {
    const section = document.getElementById(id);
    if (section) section.classList.add("hidden");
  });
}

function showHome() {
  hideAllSections();
  document.getElementById("home-section").classList.remove("hidden");
}

function showVideoSection() {
  hideAllSections();
  document.getElementById("video-section").classList.remove("hidden");
  loadScholars();
}

function showScholars() {
  hideAllSections();
  document.getElementById("video-section").classList.remove("hidden");
}

async function loadScholars() {
  const container = document.getElementById("scholars-list");

  if (!container) {
    console.error("scholars-list نہیں ملا۔");
    return;
  }

  container.textContent = "علماء کرام کی فہرست لوڈ ہو رہی ہے...";

  try {
    const response = await fetch("./data.json?v=2", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("ڈیٹا فائل نہیں ملی: " + response.status);
    }

    const data = await response.json();

    if (!Array.isArray(data.scholars)) {
      throw new Error("علماء کی فہرست درست نہیں ہے۔");
    }

    container.innerHTML = "";

    data.scholars.forEach(scholar => {
      const card = document.createElement("div");
      card.className = "scholar-card";

      const heading = document.createElement("h3");
      heading.textContent = scholar.name;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "back-btn";
      button.textContent = "بیانات دیکھیں";

      button.addEventListener("click", () => {
        showScholarVideos(scholar);
      });

      card.appendChild(heading);
      card.appendChild(button);
      container.appendChild(card);
    });

    if (data.scholars.length === 0) {
      container.textContent = "علماء کے نام جلد شامل کیے جائیں گے۔";
    }

  } catch (error) {
    console.error(error);
    container.textContent =
      "فہرست لوڈ نہیں ہو سکی۔ وجہ: " + error.message;
  }
}

function showScholarVideos(scholar) {
  hideAllSections();

  document.getElementById("scholar-videos-section").classList.remove("hidden");
  document.getElementById("selected-scholar-name").textContent = scholar.name;

  const container = document.getElementById("scholar-videos-list");
  container.innerHTML = "";

  const playlists = scholar.playlists || [];
  const videos = scholar.videos || [];

  playlists.forEach(item => {
    addVideoLink(
      container,
      item.title || "یوٹیوب پلے لسٹ دیکھیں",
      item.url
    );
  });

  videos.forEach(item => {
    addVideoLink(
      container,
      item.title || "ویڈیو دیکھیں",
      item.url
    );
  });

  if (playlists.length === 0 && videos.length === 0) {
    const note = document.createElement("p");
    note.className = "empty-note";
    note.textContent = "اس عالم دین کے بیانات کے لنکس جلد شامل کیے جائیں گے۔";
    container.appendChild(note);
  }
}

function addVideoLink(container, title, url) {
  if (!url) return;

  const card = document.createElement("div");
  card.className = "scholar-card";

  const link = document.createElement("a");
  link.href = url;
  link.textContent = "▶ " + title;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  card.appendChild(link);
  container.appendChild(card);
}

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
