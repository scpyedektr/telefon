// Galeri Uygulaması
return {
    render() {
        const photos = JSON.parse(localStorage.getItem('os_photos') || '[]');
        const defaultPhotos = [
            { emoji: '🌄', name: 'Gün Batımı' },
            { emoji: '🌊', name: 'Deniz' },
            { emoji: '🏔️', name: 'Dağlar' },
            { emoji: '🌸', name: 'Çiçekler' },
            { emoji: '🌃', name: 'Gece Şehri' },
            { emoji: '🐱', name: 'Kedi' },
            { emoji: '🍕', name: 'Pizza' },
            { emoji: '🌌', name: 'Galaksi' },
        ];
        const all = [...defaultPhotos, ...photos];

        return `
            <div style="background:#fff;min-height:100%;padding:20px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
                    <h1 style="font-size:24px">🖼️ Galeri</h1>
                    <button id="photo-add" style="padding:8px 14px;border:none;border-radius:8px;
                        background:#5ac8fa;color:#fff;font-size:13px;cursor:pointer">+ Ekle</button>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
                    ${all.map((p, i) => `
                        <div onclick="window.__openPhoto(${i})" style="aspect-ratio:1;
                            background:#f0f0f5;border-radius:8px;display:flex;align-items:center;
                            justify-content:center;font-size:40px;cursor:pointer;overflow:hidden">
                            ${p.emoji}
                        </div>
                    `).join('')}
                </div>
                <div id="photo-viewer" style="display:none;position:fixed;inset:0;
                    background:rgba(0,0,0,0.95);z-index:999;align-items:center;
                    justify-content:center;flex-direction:column;color:#fff">
                    <div id="photo-viewer-emoji" style="font-size:140px">🌄</div>
                    <div id="photo-viewer-name" style="font-size:14px;margin-top:16px;opacity:0.7">Gün Batımı</div>
                    <button onclick="window.__closePhoto()" style="position:absolute;top:20px;
                        right:20px;background:none;border:none;color:#fff;font-size:28px;cursor:pointer">✕</button>
                </div>
            </div>
        `;
    },
    init() {
        const defaultPhotos = [
            { emoji: '🌄', name: 'Gün Batımı' },
            { emoji: '🌊', name: 'Deniz' },
            { emoji: '🏔️', name: 'Dağlar' },
            { emoji: '🌸', name: 'Çiçekler' },
            { emoji: '🌃', name: 'Gece Şehri' },
            { emoji: '🐱', name: 'Kedi' },
            { emoji: '🍕', name: 'Pizza' },
            { emoji: '🌌', name: 'Galaksi' },
        ];

        window.__openPhoto = (i) => {
            const custom = JSON.parse(localStorage.getItem('os_photos') || '[]');
            const all = [...defaultPhotos, ...custom];
            const p = all[i];
            document.getElementById('photo-viewer-emoji').textContent = p.emoji;
            document.getElementById('photo-viewer-name').textContent = p.name;
            document.getElementById('photo-viewer').style.display = 'flex';
        };
        window.__closePhoto = () => {
            document.getElementById('photo-viewer').style.display = 'none';
        };

        document.getElementById('photo-add').onclick = () => {
            const emojis = ['🐶', '🐰', '🍔', '⚽', '🎸', '🚗', '🌈', '🍦'];
            const e = emojis[Math.floor(Math.random() * emojis.length)];
            const custom = JSON.parse(localStorage.getItem('os_photos') || '[]');
            custom.push({ emoji: e, name: 'Yeni Fotoğraf' });
            localStorage.setItem('os_photos', JSON.stringify(custom));
            const handler = runAppCode('photos', GH.appCache['photos'].code);
            document.getElementById('app-container').innerHTML = handler.render();
            handler.init();
        };
    }
};
