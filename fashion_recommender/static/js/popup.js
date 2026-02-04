let currentPopup = 1;
const totalPopups = 5;
let preferences = {};

function showPopup(num) {
    document.querySelectorAll('.popup').forEach(p => p.classList.remove('active'));
    document.getElementById(`popup${num}`)?.classList.add('active');
}

function saveAndNext(key, value) {
    preferences[key] = value;
    if (currentPopup < totalPopups) {
        currentPopup++;
        showPopup(currentPopup);
    }
}

function goBack() {
    if (currentPopup > 1) {
        currentPopup--;
        showPopup(currentPopup);
    }
}

function chooseCategory(category) {
    preferences.category = category;

    document.querySelectorAll('.popup').forEach(p => p.classList.remove('active'));
    document.getElementById('result').classList.add('active');

    fetchImages();
}

function fetchImages() {
    const query = `${preferences.color} ${preferences.style} ${preferences.category} outfit`;

    fetch(`/recommend?query=${query}`)
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById('images');
            container.innerHTML = '';

            data.forEach(img => {
                const image = document.createElement('img');
                image.src = img;
                container.appendChild(image);
            });
        });
}

function restart() {
    preferences = {};
    currentPopup = 1;
    showPopup(1);
}
