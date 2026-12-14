// Telefon Uygulaması
return {
    render() {
        const contacts = [
            { name: 'SETA Destek', num: '000', emoji: '🛠️' },
            { name: 'GitHub', num: '001', emoji: '🐙' },
            { name: 'Acil', num: '112', emoji: '🚨' },
            { name: 'Ev', num: '002', emoji: '🏠' },
        ];
        return `
            <div style="background:#1a1a1a;min-height:100%;color:#fff;padding:20px">
                <h1 style="font-size:24px;margin-bottom:16px">📞 Telefon</h1>
                <div style="text-align:center;margin-bottom:20px">
                    <input id="ph-num" placeholder="Numara gir..." style="width:100%;padding:14px;
                        border:1px solid #333;border-radius:12px;background:#0a0a0a;color:#fff;
                        font-size:20px;text-align:center;outline:none">
                    <button id="ph-call" style="margin-top:12px;width:100%;padding:14px;border:none;
                        border-radius:12px;background:#34c759;color:#fff;font-size:16px;font-weight:600;
                        cursor:pointer">📞 Ara</button>
                </div>

                <h2 style="font-size:14px;opacity:0.7;margin-bottom:10px">Kişiler</h2>
                <div>
                    ${contacts.map(c => `
                        <div onclick="window.__phCall('${c.num}')" style="background:#2a2a2a;border-radius:12px;
                            padding:14px;display:flex;align-items:center;gap:12px;margin-bottom:8px;cursor:pointer">
                            <div style="font-size:24px">${c.emoji}</div>
                            <div style="flex:1">
                                <div style="font-size:14px;font-weight:600">${c.name}</div>
                                <div style="font-size:12px;opacity:0.6">${c.num}</div>
                            </div>
                            <div style="font-size:20px">📞</div>
                        </div>
                    `).join('')}
                </div>
                <div id="ph-status" style="text-align:center;font-size:13px;color:#34c759;margin-top:12px"></div>
            </div>
        `;
    },
    init() {
        const call = (num) => {
            document.getElementById('ph-status').textContent = `📞 Aranıyor: ${num}...`;
            setTimeout(() => {
                document.getElementById('ph-status').textContent = `✅ ${num} çağrısı sonlandı`;
            }, 3000);
        };
        document.getElementById('ph-call').onclick = () => {
            const num = document.getElementById('ph-num').value.trim();
            if (num) call(num);
        };
        window.__phCall = call;
    }
};
