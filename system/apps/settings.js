// Ayarlar Uygulaması
return {
    render() {
        const s = JSON.parse(localStorage.getItem('os_settings') || '{}');
        return `
            <div style="padding:20px;background:#f2f2f7;min-height:100%">
                <h1 style="font-size:26px;margin-bottom:20px;color:#000">⚙️ Ayarlar</h1>

                <div style="background:#fff;border-radius:14px;overflow:hidden;margin-bottom:16px">
                    <div style="padding:14px 16px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">👤 Kullanıcı Adı</span>
                        <input id="set-username" value="${s.username || 'SETA Kullanıcı'}" 
                            style="border:none;text-align:right;font-size:13px;color:#007aff;outline:none;background:transparent">
                    </div>
                    <div style="padding:14px 16px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">🌐 Dil</span>
                        <select id="set-lang" style="border:none;font-size:13px;color:#007aff;background:transparent;outline:none">
                            <option value="tr" ${s.lang === 'tr' ? 'selected' : ''}>Türkçe</option>
                            <option value="en" ${s.lang === 'en' ? 'selected' : ''}>English</option>
                        </select>
                    </div>
                    <div style="padding:14px 16px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">🎨 Tema</span>
                        <select id="set-theme" style="border:none;font-size:13px;color:#007aff;background:transparent;outline:none">
                            <option value="light" ${s.theme === 'light' ? 'selected' : ''}>Açık</option>
                            <option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>Koyu</option>
                        </select>
                    </div>
                    <div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">🔔 Bildirimler</span>
                        <input type="checkbox" id="set-notif" ${s.notif !== false ? 'checked' : ''}
                            style="width:20px;height:20px;accent-color:#34c759">
                    </div>
                </div>

                <div style="background:#fff;border-radius:14px;overflow:hidden;margin-bottom:16px">
                    <div style="padding:14px 16px;border-bottom:1px solid #eee">
                        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
                            <span style="font-size:14px;color:#000">🔊 Ses Seviyesi</span>
                            <span id="set-vol-val" style="font-size:13px;color:#007aff">${OS.volume}%</span>
                        </div>
                        <input type="range" id="set-vol" min="0" max="100" value="${OS.volume}"
                            style="width:100%;accent-color:#007aff">
                    </div>
                    <div style="padding:14px 16px">
                        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
                            <span style="font-size:14px;color:#000">🔆 Parlaklık</span>
                            <span id="set-bright-val" style="font-size:13px;color:#007aff">${OS.brightness}%</span>
                        </div>
                        <input type="range" id="set-bright" min="20" max="100" value="${OS.brightness}"
                            style="width:100%;accent-color:#007aff">
                    </div>
                </div>

                <div style="background:#fff;border-radius:14px;overflow:hidden;margin-bottom:16px">
                    <div style="padding:14px 16px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">📡 Wi-Fi</span>
                        <span style="font-size:13px;color:${OS.wifiOn ? '#34c759' : '#8e8e93'}">${OS.wifiOn ? 'Açık' : 'Kapalı'}</span>
                    </div>
                    <div style="padding:14px 16px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">🔵 Bluetooth</span>
                        <span style="font-size:13px;color:${OS.btOn ? '#007aff' : '#8e8e93'}">${OS.btOn ? 'Açık' : 'Kapalı'}</span>
                    </div>
                    <div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">🔋 Pil</span>
                        <span style="font-size:13px;color:#34c759">${OS.battery}%</span>
                    </div>
                </div>

                <div style="background:#fff;border-radius:14px;overflow:hidden">
                    <div style="padding:14px 16px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">📱 Sistem Sürümü</span>
                        <span style="font-size:13px;color:#8e8e93">v${GH.bios?.version || '1.0.0'}</span>
                    </div>
                    <div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:14px;color:#000">👨‍💻 Geliştirici</span>
                        <span style="font-size:13px;color:#8e8e93">SETA</span>
                    </div>
                </div>

                <button id="set-save" style="width:100%;margin-top:16px;padding:14px;border:none;
                    border-radius:12px;background:#007aff;color:#fff;font-size:15px;font-weight:600;
                    cursor:pointer">💾 Ayarları Kaydet</button>
            </div>
        `;
    },
    init() {
        const load = () => JSON.parse(localStorage.getItem('os_settings') || '{}');
        const save = (obj) => localStorage.setItem('os_settings', JSON.stringify(obj));

        const vol = document.getElementById('set-vol');
        const bright = document.getElementById('set-bright');

        vol.oninput = (e) => {
            OS.volume = +e.target.value;
            document.getElementById('set-vol-val').textContent = OS.volume + '%';
            if (typeof updateVolumeUI === 'function') updateVolumeUI();
        };
        bright.oninput = (e) => {
            OS.brightness = +e.target.value;
            document.getElementById('set-bright-val').textContent = OS.brightness + '%';
            if (typeof applyBrightness === 'function') applyBrightness();
        };

        document.getElementById('set-save').onclick = () => {
            const obj = {
                username: document.getElementById('set-username').value,
                lang: document.getElementById('set-lang').value,
                theme: document.getElementById('set-theme').value,
                notif: document.getElementById('set-notif').checked,
            };
            save(obj);
            if (typeof showToast === 'function') showToast('✅ Ayarlar kaydedildi');
        };
    }
};
