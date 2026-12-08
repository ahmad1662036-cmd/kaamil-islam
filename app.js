function hideAllSections() {
  document.getElementById("home-section").classList.add("hidden");
  document.getElementById("video-section").classList.add("hidden");
  document.getElementById("scholar-videos-section").classList.add("hidden");
  document.getElementById("references-section").classList.add("hidden");
}

function clearPageHash() {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

function showHome() {
  hideAllSections();
  document.getElementById("home-section").classList.remove("hidden");
  clearPageHash();
  window.scrollTo(0, 0);
}

function showReferenceSection() {
  hideAllSections();
  document.getElementById("references-section").classList.remove("hidden");
}

async function showVideoSection() {
  hideAllSections();
  document.getElementById("video-section").classList.remove("hidden");
  await loadScholars();
}

async function loadScholars() {
  const container = document.getElementById("scholars-list");
  container.innerHTML = "علماء کرام کی فہرست لوڈ ہو رہی ہے...";

  try {
    const response = await fetch("./data.json?v=" + Date.now(), {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Data file not found");
    }

    const data = await response.json();

    if (!Array.isArray(data.scholars)) {
      throw new Error("Scholars list is missing");
    }

    container.innerHTML = "";

    data.scholars.forEach(function(scholar) {
      const card = document.createElement("div");
      card.className = "scholar-card";

      const heading = document.createElement("h3");
      heading.textContent = scholar.name;

      const button = document.createElement("button");
      button.className = "back-btn";
      button.textContent = "بیانات دیکھیں";

      button.addEventListener("click", function() {
        showScholarVideos(scholar);
      });

      card.appendChild(heading);
      card.appendChild(button);
      container.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    container.textContent = "علماء کی فہرست لوڈ نہیں ہو سکی۔ دوبارہ کوشش کریں۔";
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

  playlists.forEach(function(item) {
    addVideoLink(container, item.title || "یوٹیوب پلے لسٹ دیکھیں", item.url);
  });

  videos.forEach(function(item) {
    addVideoLink(container, item.title || "ویڈیو دیکھیں", item.url);
  });

  if (playlists.length === 0 && videos.length === 0) {
    const note = document.createElement("p");
    note.className = "empty-note";
    note.textContent = "اس عالم دین کے بیانات جلد شامل کیے جائیں گے۔";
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

// ہر نئی لوڈنگ یا ریفریش پر ہمیشہ مرکزی صفحہ کھلے
window.addEventListener("DOMContentLoaded", function() {
  clearPageHash();
  showHome();
  window.scrollTo(0, 0);
});

// اگر براؤزر محفوظ شدہ صفحہ واپس کھولے تب بھی مرکزی صفحہ دکھائیں
window.addEventListener("pageshow", function(event) {
  if (event.persisted) {
    clearPageHash();
    showHome();
    window.scrollTo(0, 0);
  }
});
