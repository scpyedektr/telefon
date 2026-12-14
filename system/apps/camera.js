// Kamera Uygulaması (Simülasyon)
return {
    render() {
        return `
            <div style="background:#000;min-height:100%;color:#fff;display:flex;flex-direction:column">
                <div style="flex:1;background:linear-gradient(135deg,#333,#111);display:flex;
                    align-items:center;justify-content:center;font-size:120px" id="cam-view">📷</div>
                <div style="padding:20px;display:flex;justify-content:center;align-items:center;gap:30px">
                    <button id="cam-switch" style="background:#333;border:none;color:#fff;
                        width:50px;height:50px;border-radius:50%;font-size:22px;cursor:pointer">🔄</button>
                    <button id="cam-shot" style="background:#fff;border:4px solid #555;
                        width:70px;height:70px;border-radius:50%;font-size:24px;cursor:pointer">📸</button>
                    <button id="cam-gallery" style="background:#333;border:none;color:#fff;
                        width:50px;height:50px;border-radius:50%;font-size:22px;cursor:pointer">🖼️</button>
                </div>
                <div id="cam-result" style="padding:0 20px 20px;text-align:center;font-size:13px;opacity:0.7"></div>
            </div>
        `;
    },
    init() {
        const view = document.getElementById('cam-view');
        const result = document.getElementById('cam-result');
        const views = ['📷', '🤳', '🌅', '🌃', '🐾', '🍔'];

        document.getElementById('cam-switch').onclick = () => {
            view.textContent = views[Math.floor(Math.random() * views.length)];
            result.textContent = '';
        };

        document.getElementById('cam-shot').onclick = () => {
            result.textContent = '📸 Fotoğraf çekildi!';
            const photos = JSON.parse(localStorage.getItem('os_photos') || '[]');
            photos.push({ emoji: view.textContent, name: 'Kamera ' + new Date().toLocaleTimeString('tr-TR') });
            localStorage.setItem('os_photos', JSON.stringify(photos));
            setTimeout(() => { result.textContent = ''; }, 2000);
        };

        document.getElementById('cam-gallery').onclick = () => {
            if (typeof openApp === 'function') openApp('photos');
        };
    }
};
