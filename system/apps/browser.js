// Tarayıcı Uygulaması
return {
    render() {
        return `
            <div style="background:#f2f2f7;min-height:100%;display:flex;flex-direction:column">
                <div style="padding:12px;display:flex;gap:8px;background:#fff;border-bottom:1px solid #ddd">
                    <input id="br-url" value="https://example.com" placeholder="URL gir..."
                        style="flex:1;padding:10px;border:1px solid #ddd;border-radius:8px;font-size:13px;outline:none">
                    <button id="br-go" style="padding:10px 16px;border:none;border-radius:8px;
                        background:#007aff;color:#fff;font-weight:600;cursor:pointer">Git</button>
                </div>
                <div style="padding:12px;display:flex;gap:6px;flex-wrap:wrap">
                    <button onclick="window.__brGo('https://example.com')" style="padding:6px 12px;border:none;border-radius:6px;background:#e5e5ea;font-size:12px;cursor:pointer">example.com</button>
                    <button onclick="window.__brGo('https://github.com/scpyedektr/telefon')" style="padding:6px 12px;border:none;border-radius:6px;background:#e5e5ea;font-size:12px;cursor:pointer">GitHub Repo</button>
                    <button onclick="window.__brGo('https://wikipedia.org')" style="padding:6px 12px;border:none;border-radius:6px;background:#e5e5ea;font-size:12px;cursor:pointer">Wikipedia</button>
                </div>
                <iframe id="br-frame" src="https://example.com" style="flex:1;border:none;width:100%"></iframe>
            </div>
        `;
    },
    init() {
        const go = () => {
            const url = document.getElementById('br-url').value;
            document.getElementById('br-frame').src = url;
        };
        document.getElementById('br-go').onclick = go;
        document.getElementById('br-url').onkeydown = (e) => { if (e.key === 'Enter') go(); };
        window.__brGo = (url) => {
            document.getElementById('br-url').value = url;
            document.getElementById('br-frame').src = url;
        };
    }
};
