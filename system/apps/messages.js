// Mesajlar Uygulaması
return {
    render() {
        const msgs = JSON.parse(localStorage.getItem('os_messages') || '[]');
        const defaultMsgs = [
            { from: 'SETA', text: 'Sisteme hoş geldin! 🚀', time: '09:41' },
            { from: 'GitHub', text: 'Yeni bios güncellemesi mevcut.', time: '10:15' },
        ];
        const all = [...defaultMsgs, ...msgs];

        return `
            <div style="background:#fff;min-height:100%;padding:20px">
                <h1 style="font-size:24px;margin-bottom:16px">💬 Mesajlar</h1>

                <div style="display:flex;gap:8px;margin-bottom:16px">
                    <input id="msg-input" placeholder="Mesaj yaz..." style="flex:1;padding:12px;
                        border:1px solid #ddd;border-radius:20px;font-size:14px;outline:none">
                    <button id="msg-send" style="padding:12px 18px;border:none;border-radius:20px;
                        background:#34c759;color:#fff;font-weight:600;cursor:pointer">Gönder</button>
                </div>

                <div id="msg-list">
                    ${all.map((m, i) => `
                        <div style="background:#f2f2f7;border-radius:16px;padding:12px 16px;margin-bottom:8px">
                            <div style="display:flex;justify-content:space-between;margin-bottom:4px">
                                <strong style="font-size:13px;color:#000">${m.from}</strong>
                                <span style="font-size:11px;color:#8e8e93">${m.time}</span>
                            </div>
                            <p style="font-size:14px;color:#333;margin:0">${m.text}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    init() {
        document.getElementById('msg-send').onclick = () => {
            const input = document.getElementById('msg-input');
            const text = input.value.trim();
            if (!text) return;
            const msgs = JSON.parse(localStorage.getItem('os_messages') || '[]');
            const now = new Date();
            msgs.push({
                from: 'Ben',
                text,
                time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
            });
            localStorage.setItem('os_messages', JSON.stringify(msgs));
            input.value = '';
            const handler = runAppCode('messages', GH.appCache['messages'].code);
            document.getElementById('app-container').innerHTML = handler.render();
            handler.init();
        };
    }
};
