let color = "";
let style = "";
let category = "";

const UNSPLASH_KEY = "u0mE1xjLDbUNxwN_axI2wc0Bv44OCDDkT_ERvqemrBo"; // 👈 ONLY HERE

function showPopup(n) {
  document.querySelectorAll(".popup").forEach(p => p.classList.remove("active"));
  document.getElementById(`popup${n}`).classList.add("active");
}

function backTo(n) {
  showPopup(n);
}

function setColor(c) {
  color = c;
  showPopup(2);
}

function setStyle(s) {
  style = s;
  showPopup(3);
}

function setCategory(cat) {
  category = cat;
  document.getElementById("overlay").style.display = "none";
  loadImages();
}

function loadImages() {
  const query = `${color} ${style} ${category} outfit`;
  document.getElementById("result-title").innerText =
    `Recommended ${category}s (${color}, ${style})`;

  fetch(`https://api.unsplash.com/search/photos?query=${query}&per_page=9&client_id=${UNSPLASH_KEY}`)
    .then(res => res.json())
    .then(data => {
      const results = document.getElementById("results");
      results.innerHTML = "";
      data.results.forEach(photo => {
        const img = document.createElement("img");
        img.src = photo.urls.small;
        results.appendChild(img);
      });
    });
}

function restart() {
  document.getElementById("overlay").style.display = "flex";
  showPopup(1);
}
