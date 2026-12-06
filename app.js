function showVideoSection() {
    document.getElementById('home-section').classList.add('hidden');
    document.getElementById('video-section').classList.remove('hidden');
    loadScholars();
}

function showHome() {
    document.getElementById('video-section').classList.add('hidden');
    document.getElementById('home-section').classList.remove('hidden');
}

async function loadScholars() {
    const listContainer = document.getElementById('scholars-list');
    listContainer.innerHTML = '<p>لوڈ ہو رہا ہے...</p>';

    try {
        const response = await fetch('data.json');
        const data = await response.json();
        listContainer.innerHTML = '';

        data.scholars.forEach(scholar => {
            const card = document.createElement('div');
            card.className = 'scholar-card';

            let linksHtml = '';
            if (scholar.playlists && scholar.playlists.length > 0) {
                linksHtml = '<ul class="playlist-links">';
                scholar.playlists.forEach(item => {
                    linksHtml += `<li>▶ <a href="${item.url}" target="_blank">${item.title}</a></li>`;
                });
                linksHtml += '</ul>';
            } else {
                linksHtml = '<p class="empty-note">پلے لسٹ اور یوٹیوب لنکس جلد شامل کیے جائیں گے۔</p>';
            }

            card.innerHTML = `
                <h3>${scholar.name}</h3>
                ${linksHtml}
            `;
            listContainer.appendChild(card);
        });
    } catch (error) {
        listContainer.innerHTML = '<p>ڈیٹا لوڈ کرنے میں مسئلہ پیش آیا۔</p>';
    }
}