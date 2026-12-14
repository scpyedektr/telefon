// Tarayıcı Uygulaması — Arama + Uygulama İçi Sonuçlar
return {
    render() {
        return `
            <div style="background:#f2f2f7;min-height:100%;display:flex;flex-direction:column">
                <div style="padding:12px;background:#fff;border-bottom:1px solid #ddd">
                    <div style="display:flex;gap:8px;margin-bottom:8px">
                        <input id="br-url" placeholder="Ara veya URL gir..."
                            style="flex:1;padding:10px;border:1px solid #ddd;border-radius:10px;
                            font-size:13px;outline:none">
                        <button id="br-go" style="padding:10px 16px;border:none;border-radius:10px;
                            background:#007aff;color:#fff;font-weight:600;cursor:pointer">Git</button>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <button onclick="window.__brEngine('google')" style="padding:6px 12px;border:none;border-radius:6px;background:#e5e5ea;font-size:12px;cursor:pointer">🔍 Google</button>
                        <button onclick="window.__brEngine('youtube')" style="padding:6px 12px;border:none;border-radius:6px;background:#ff3b30;color:#fff;font-size:12px;cursor:pointer">▶ YouTube</button>
                        <button onclick="window.__brEngine('wikipedia')" style="padding:6px 12px;border:none;border-radius:6px;background:#e5e5ea;font-size:12px;cursor:pointer">📖 Wikipedia</button>
                        <button onclick="window.__brEngine('github')" style="padding:6px 12px;border:none;border-radius:6px;background:#24292e;color:#fff;font-size:12px;cursor:pointer">🐙 GitHub</button>
                    </div>
                </div>

                <div id="br-content" style="flex:1;overflow-y:auto;padding:16px;background:#fff">
                    <div style="text-align:center;padding:40px 20px;color:#8e8e93">
                        <div style="font-size:48px;margin-bottom:12px">🌐</div>
                        <div style="font-size:14px">Arama yap veya URL gir</div>
                    </div>
                </div>

                <div style="padding:10px 16px;background:#fff;border-top:1px solid #ddd;
                    display:flex;justify-content:space-around;font-size:12px;color:#007aff">
                    <button onclick="window.__brBack()" style="background:none;border:none;color:#007aff;cursor:pointer">⬅ Geri</button>
                    <button onclick="window.__brRefresh()" style="background:none;border:none;color:#007aff;cursor:pointer">🔄 Yenile</button>
                    <button onclick="window.__brExternal()" style="background:none;border:none;color:#007aff;cursor:pointer">↗ Dışarıda Aç</button>
                </div>
            </div>
        `;
    },
    init() {
        const content = document.getElementById('br-content');
        const urlInput = document.getElementById('br-url');
        let history = [];
        let currentUrl = '';
        let currentEngine = 'google';

        const setContent = (html) => { content.innerHTML = html; };

        const showExternal = (url, title) => {
            setContent(`
                <div style="text-align:center;padding:40px 20px">
                    <div style="font-size:48px;margin-bottom:12px">🔗</div>
                    <h2 style="font-size:16px;margin-bottom:8px">${title}</h2>
                    <p style="font-size:12px;color:#8e8e93;margin-bottom:16px">
                        Bu site güvenlik nedeniyle uygulama içinde açılamaz.
                    </p>
                    <div style="font-size:11px;color:#007aff;word-break:break-all;margin-bottom:16px">${url}</div>
                    <a href="${url}" target="_blank" rel="noopener noreferrer"
                        style="display:inline-block;padding:12px 24px;background:#007aff;color:#fff;
                        border-radius:10px;text-decoration:none;font-size:14px;font-weight:600">
                        ↗ Dışarıda Aç
                    </a>
                </div>
            `);
        };

        const embeddable = [
            /wikipedia\.org/i,
            /example\.com/i,
            /github\.com/i,
            /raw\.githubusercontent\.com/i,
            /openstreetmap\.org/i,
            /bing\.com/i,
            /duckduckgo\.com/i,
        ];

        const navigate = (url) => {
            if (!url) return;
            if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
            history.push(currentUrl);
            currentUrl = url;
            urlInput.value = url;

            if (embeddable.some(r => r.test(url))) {
                setContent(`
                    <iframe src="${url}" style="width:100%;height:100%;border:none;border-radius:8px"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>
                `);
            } else {
                showExternal(url, url.replace(/^https?:\/\//, '').split('/')[0]);
            }
        };

        // Wikipedia API ile uygulama içi arama
        const searchWikipedia = async (q) => {
            setContent(`<div style="text-align:center;padding:40px;color:#8e8e93">Aranıyor...</div>`);
            try {
                const res = await fetch(`https://tr.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&format=json&origin=*`);
                const data = await res.json();
                const results = data.query?.search || [];
                if (!results.length) {
                    setContent(`<div style="padding:20px;color:#8e8e93">Sonuç bulunamadı</div>`);
                    return;
                }
                setContent(`
                    <div>
                        ${results.map(r => `
                            <div onclick="window.__brWiki('${r.title}')" style="padding:12px;border-bottom:1px solid #eee;cursor:pointer">
                                <div style="font-size:14px;font-weight:600;color:#007aff">${r.title}</div>
                                <div style="font-size:12px;color:#555;margin-top:4px">${r.snippet.replace(/<[^>]+>/g,'')}...</div>
                            </div>
                        `).join('')}
                    </div>
                `);
            } catch (e) {
                setContent(`<div style="padding:20px;color:#ff3b30">Arama hatası: ${e.message}</div>`);
            }
        };

        window.__brWiki = async (title) => {
            setContent(`<div style="text-align:center;padding:40px;color:#8e8e93">Yükleniyor...</div>`);
            try {
                const res = await fetch(`https://tr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
                const data = await res.json();
                setContent(`
                    <div style="padding:20px">
                        <h2 style="font-size:18px;margin-bottom:12px">${data.title}</h2>
                        <img src="${data.thumbnail?.source || ''}" style="max-width:100%;border-radius:8px;margin-bottom:12px" onerror="this.style.display='none'">
                        <p style="font-size:13px;line-height:1.6;color:#333">${data.extract || 'Özet bulunamadı.'}</p>
                    </div>
                `);
            } catch (e) {
                setContent(`<div style="padding:20px;color:#ff3b30">Hata: ${e.message}</div>`);
            }
        };

        const doSearch = (engine, q) => {
            currentEngine = engine;
            if (engine === 'wikipedia') {
                searchWikipedia(q);
            } else if (engine === 'youtube') {
                window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, '_blank');
                showExternal(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, 'YouTube Arama');
            } else if (engine === 'github') {
                window.open(`https://github.com/search?q=${encodeURIComponent(q)}`, '_blank');
                showExternal(`https://github.com/search?q=${encodeURIComponent(q)}`, 'GitHub Arama');
            } else {
                window.open(`https://www.google.com/search?q=${encodeURIComponent(q)}`, '_blank');
                showExternal(`https://www.google.com/search?q=${encodeURIComponent(q)}`, 'Google Arama');
            }
        };

        const go = () => {
            const val = urlInput.value.trim();
            if (!val) return;
            if (/^https?:\/\//i.test(val) || val.includes('.')) {
                navigate(val);
            } else {
                doSearch(currentEngine, val);
            }
        };

        document.getElementById('br-go').onclick = go;
        urlInput.onkeydown = (e) => { if (e.key === 'Enter') go(); };

        window.__brEngine = (engine) => {
            const q = urlInput.value.trim();
            if (q) doSearch(engine, q);
            else currentEngine = engine;
        };
        window.__brBack = () => {
            if (history.length) navigate(history.pop());
        };
        window.__brRefresh = () => { if (currentUrl) navigate(currentUrl); };
        window.__brExternal = () => { if (currentUrl) window.open(currentUrl, '_blank'); };
    }
};
