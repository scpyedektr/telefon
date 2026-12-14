// Tarayıcı Uygulaması (Arama + Iframe engelini aşan sistem)
return {
    render() {
        return `
            <div style="background:#f2f2f7;min-height:100%;display:flex;flex-direction:column">
                <!-- ÜST BAR -->
                <div style="padding:12px;background:#fff;border-bottom:1px solid #ddd">
                    <div style="display:flex;gap:8px;margin-bottom:8px">
                        <input id="br-url" placeholder="Ara veya URL gir..."
                            style="flex:1;padding:10px;border:1px solid #ddd;border-radius:10px;
                            font-size:13px;outline:none">
                        <button id="br-go" style="padding:10px 16px;border:none;border-radius:10px;
                            background:#007aff;color:#fff;font-weight:600;cursor:pointer">Git</button>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <button onclick="window.__brSearch('google')" style="padding:6px 12px;border:none;border-radius:6px;background:#e5e5ea;font-size:12px;cursor:pointer">🔍 Google</button>
                        <button onclick="window.__brSearch('youtube')" style="padding:6px 12px;border:none;border-radius:6px;background:#ff3b30;color:#fff;font-size:12px;cursor:pointer">▶ YouTube</button>
                        <button onclick="window.__brSearch('wikipedia')" style="padding:6px 12px;border:none;border-radius:6px;background:#e5e5ea;font-size:12px;cursor:pointer">📖 Wikipedia</button>
                        <button onclick="window.__brSearch('github')" style="padding:6px 12px;border:none;border-radius:6px;background:#24292e;color:#fff;font-size:12px;cursor:pointer">🐙 GitHub</button>
                    </div>
                </div>

                <!-- SONUÇ ALANI -->
                <div id="br-content" style="flex:1;overflow-y:auto;padding:16px;background:#fff">
                    <div style="text-align:center;padding:40px 20px;color:#8e8e93">
                        <div style="font-size:48px;margin-bottom:12px">🌐</div>
                        <div style="font-size:14px">Arama yap veya URL gir</div>
                        <div style="font-size:12px;margin-top:6px;opacity:0.7">
                            Not: YouTube/Google gibi siteler güvenlik nedeniyle iframe'de açılmaz.
                        </div>
                    </div>
                </div>

                <!-- ALT ARAÇ ÇUBUĞU -->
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

        const setContent = (html) => { content.innerHTML = html; };

        const showExternalNotice = (url, title) => {
            setContent(`
                <div style="text-align:center;padding:40px 20px">
                    <div style="font-size:48px;margin-bottom:12px">🔗</div>
                    <h2 style="font-size:16px;margin-bottom:8px">${title}</h2>
                    <p style="font-size:12px;color:#8e8e93;margin-bottom:16px">
                        Bu site güvenlik nedeniyle uygulama içinde açılamaz.<br>
                        Dışarıda açmak için butona bas:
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

        const embeddableSites = [
            { match: /wikipedia\.org/i, title: 'Wikipedia' },
            { match: /example\.com/i, title: 'Example' },
            { match: /github\.com/i, title: 'GitHub' },
            { match: /raw\.githubusercontent\.com/i, title: 'GitHub Raw' },
            { match: /openstreetmap\.org/i, title: 'OpenStreetMap' },
            { match: /bing\.com/i, title: 'Bing' },
            { match: /duckduckgo\.com/i, title: 'DuckDuckGo' },
        ];

        const navigate = (url) => {
            if (!url) return;
            if (!/^https?:\/\//i.test(url)) {
                url = 'https://' + url;
            }
            currentUrl = url;
            urlInput.value = url;

            const embeddable = embeddableSites.find(s => s.match.test(url));
            if (embeddable) {
                setContent(`
                    <iframe src="${url}" style="width:100%;height:100%;border:none;border-radius:8px"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>
                `);
            } else {
                showExternalNotice(url, embeddable ? embeddable.title : 'Dış Site');
            }
        };

        const search = (engine, query) => {
            const q = encodeURIComponent(query || '');
            const urls = {
                google: `https://www.google.com/search?q=${q}`,
                youtube: `https://www.youtube.com/results?search_query=${q}`,
                wikipedia: `https://tr.wikipedia.org/w/index.php?search=${q}`,
                github: `https://github.com/search?q=${q}`,
            };
            const url = urls[engine] || urls.google;
            navigate(url);
        };

        const go = () => {
            const val = urlInput.value.trim();
            if (!val) return;
            if (/^https?:\/\//i.test(val) || val.includes('.')) {
                navigate(val);
            } else {
                search('google', val);
            }
        };

        document.getElementById('br-go').onclick = go;
        urlInput.onkeydown = (e) => { if (e.key === 'Enter') go(); };

        window.__brSearch = (engine) => {
            const q = urlInput.value.trim();
            search(engine, q);
        };

        window.__brGo = (url) => navigate(url);
        window.__brBack = () => {
            if (history.length > 0) {
                const prev = history.pop();
                navigate(prev);
            }
        };
        window.__brRefresh = () => { if (currentUrl) navigate(currentUrl); };
        window.__brExternal = () => {
            if (currentUrl) window.open(currentUrl, '_blank', 'noopener,noreferrer');
        };
    }
};
