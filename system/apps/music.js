// Müzik Çalar Uygulaması
return {
    render() {
        const songs = [
            { title: 'SETA Anthem', artist: 'SETA Studios', dur: 215, emoji: '🎵' },
            { title: 'Gece Yarısı', artist: 'Luna', dur: 198, emoji: '🌙' },
            { title: 'Dijital Rüya', artist: 'Cyber', dur: 242, emoji: '🌌' },
            { title: 'Yıldız Tozu', artist: 'Nova', dur: 187, emoji: '✨' },
        ];
        return `
            <div style="background:linear-gradient(180deg,#1a1a2e,#0f0f1e);min-height:100%;color:#fff;padding:20px">
                <h1 style="font-size:22px;margin-bottom:16px">🎵 Müzik</h1>
                <div id="music-now" style="background:rgba(255,255,255,0.08);border-radius:20px;padding:24px;text-align:center;margin-bottom:20px">
                    <div id="music-cover" style="font-size:80px;margin-bottom:12px">🎵</div>
                    <div id="music-title" style="font-size:18px;font-weight:600">Parça seç</div>
                    <div id="music-artist" style="font-size:13px;opacity:0.6;margin-top:4px">—</div>
                    <div style="height:4px;background:rgba(255,255,255,0.15);border-radius:2px;margin:20px 0 8px">
                        <div id="music-progress" style="height:100%;width:0%;background:#ff2d55;border-radius:2px;transition:width 0.3s"></div>
                    </div>
                    <div style="display:flex;justify-content:space-between;font-size:10px;opacity:0.6">
                        <span id="music-cur">0:00</span>
                        <span id="music-dur">0:00</span>
                    </div>
                    <div style="display:flex;justify-content:center;gap:24px;margin-top:16px;font-size:24px">
                        <button id="music-prev" style="background:none;border:none;color:#fff;cursor:pointer">⏮️</button>
                        <button id="music-play" style="background:none;border:none;color:#fff;font-size:36px;cursor:pointer">▶️</button>
                        <button id="music-next" style="background:none;border:none;color:#fff;cursor:pointer">⏭️</button>
                    </div>
                </div>

                <h2 style="font-size:14px;opacity:0.7;margin-bottom:10px">Çalma Listesi</h2>
                <div id="music-list"></div>
            </div>
        `;
    },
    init() {
        const songs = [
            { title: 'SETA Anthem', artist: 'SETA Studios', dur: 215, emoji: '🎵' },
            { title: 'Gece Yarısı', artist: 'Luna', dur: 198, emoji: '🌙' },
            { title: 'Dijital Rüya', artist: 'Cyber', dur: 242, emoji: '🌌' },
            { title: 'Yıldız Tozu', artist: 'Nova', dur: 187, emoji: '✨' },
        ];
        let idx = 0;
        let playing = false;
        let timer = null;
        let elapsed = 0;

        const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

        const list = document.getElementById('music-list');
        songs.forEach((s, i) => {
            const row = document.createElement('div');
            row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px;background:rgba(255,255,255,0.05);border-radius:12px;margin-bottom:8px;cursor:pointer';
            row.innerHTML = `
                <div style="font-size:24px">${s.emoji}</div>
                <div style="flex:1">
                    <div style="font-size:14px;font-weight:500">${s.title}</div>
                    <div style="font-size:11px;opacity:0.6">${s.artist} • ${fmt(s.dur)}</div>
                </div>
                <div style="font-size:16px">▶</div>
            `;
            row.onclick = () => { idx = i; elapsed = 0; load(); play(); };
            list.appendChild(row);
        });

        const load = () => {
            const s = songs[idx];
            document.getElementById('music-cover').textContent = s.emoji;
            document.getElementById('music-title').textContent = s.title;
            document.getElementById('music-artist').textContent = s.artist;
            document.getElementById('music-dur').textContent = fmt(s.dur);
            document.getElementById('music-cur').textContent = '0:00';
            document.getElementById('music-progress').style.width = '0%';
        };

        const play = () => {
            playing = true;
            document.getElementById('music-play').textContent = '⏸️';
            clearInterval(timer);
            timer = setInterval(() => {
                elapsed += 1;
                const s = songs[idx];
                if (elapsed >= s.dur) { next(); return; }
                document.getElementById('music-cur').textContent = fmt(elapsed);
                document.getElementById('music-progress').style.width = (elapsed / s.dur * 100) + '%';
            }, 1000);
        };

        const pause = () => {
            playing = false;
            document.getElementById('music-play').textContent = '▶️';
            clearInterval(timer);
        };

        const next = () => {
            idx = (idx + 1) % songs.length;
            elapsed = 0;
            load();
            if (playing) play();
        };

        const prev = () => {
            idx = (idx - 1 + songs.length) % songs.length;
            elapsed = 0;
            load();
            if (playing) play();
        };

        document.getElementById('music-play').onclick = () => playing ? pause() : play();
        document.getElementById('music-next').onclick = next;
        document.getElementById('music-prev').onclick = prev;

        load();
    }
};
