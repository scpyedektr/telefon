// Saat / Alarm Uygulaması
return {
    render() {
        const alarms = JSON.parse(localStorage.getItem('os_alarms') || '[]');
        return `
            <div style="background:#000;min-height:100%;color:#fff;padding:20px">
                <h1 style="font-size:24px;margin-bottom:16px">⏰ Saat</h1>

                <div style="background:#1a1a1a;border-radius:16px;padding:24px;text-align:center;margin-bottom:20px">
                    <div id="clock-big" style="font-size:64px;font-weight:200;letter-spacing:-2px">--:--</div>
                    <div id="clock-date-big" style="font-size:14px;opacity:0.6;margin-top:8px"></div>
                </div>

                <h2 style="font-size:14px;opacity:0.7;margin-bottom:10px">Alarmlar</h2>
                <div style="display:flex;gap:8px;margin-bottom:16px">
                    <input type="time" id="alarm-time" style="flex:1;padding:12px;border:1px solid #333;
                        border-radius:8px;background:#1a1a1a;color:#fff;font-size:14px">
                    <button id="alarm-add" style="padding:12px 18px;border:none;border-radius:8px;
                        background:#ff3b30;color:#fff;font-weight:600;cursor:pointer">+ Ekle</button>
                </div>
                <div id="alarm-list">
                    ${alarms.map((a, i) => `
                        <div style="background:#1a1a1a;border-radius:12px;padding:14px;
                            display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                            <div style="font-size:20px;font-weight:300">${a.time}</div>
                            <button onclick="window.__delAlarm(${i})"
                                style="background:none;border:none;color:#ff3b30;font-size:20px;cursor:pointer">🗑️</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    init() {
        const update = () => {
            const now = new Date();
            document.getElementById('clock-big').textContent =
                String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
            document.getElementById('clock-date-big').textContent =
                now.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
        };
        update();
        setInterval(update, 1000);

        document.getElementById('alarm-add').onclick = () => {
            const t = document.getElementById('alarm-time').value;
            if (!t) return;
            const alarms = JSON.parse(localStorage.getItem('os_alarms') || '[]');
            alarms.push({ time: t });
            localStorage.setItem('os_alarms', JSON.stringify(alarms));
            const handler = runAppCode('clock', GH.appCache['clock'].code);
            document.getElementById('app-container').innerHTML = handler.render();
            handler.init();
        };

        window.__delAlarm = (i) => {
            const alarms = JSON.parse(localStorage.getItem('os_alarms') || '[]');
            alarms.splice(i, 1);
            localStorage.setItem('os_alarms', JSON.stringify(alarms));
            const handler = runAppCode('clock', GH.appCache['clock'].code);
            document.getElementById('app-container').innerHTML = handler.render();
            handler.init();
        };
    }
};
