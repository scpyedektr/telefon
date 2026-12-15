// Takvim Uygulaması
return {
    render() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const today = now.getDate();

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const monthNames = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
                            'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
        const dayNames = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'];

        let cells = '';
        const offset = (firstDay + 6) % 7; // Pazartesi başlangıç
        for (let i = 0; i < offset; i++) {
            cells += `<div style="padding:10px;text-align:center;color:#ccc"></div>`;
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const isToday = d === today;
            cells += `
                <div style="padding:10px;text-align:center;border-radius:8px;
                    ${isToday ? 'background:#ff3b30;color:#fff;font-weight:700' : 'color:#000'}">
                    ${d}
                </div>
            `;
        }

        return `
            <div style="background:#fff;min-height:100%;padding:20px">
                <h1 style="font-size:24px;margin-bottom:16px">📅 Takvim</h1>

                <div style="background:#f2f2f7;border-radius:14px;padding:16px;margin-bottom:16px;text-align:center">
                    <div style="font-size:18px;font-weight:600;color:#000">${monthNames[month]} ${year}</div>
                    <div style="font-size:12px;color:#8e8e93;margin-top:4px">
                        Bugün: ${today} ${monthNames[month]} ${year}
                    </div>
                </div>

                <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;background:#fff;border-radius:12px;padding:8px">
                    ${dayNames.map(d => `<div style="text-align:center;font-size:11px;color:#8e8e93;font-weight:600;padding:8px">${d}</div>`).join('')}
                    ${cells}
                </div>

                <div style="margin-top:20px">
                    <h2 style="font-size:14px;color:#000;margin-bottom:8px">Etkinlikler</h2>
                    <div id="cal-events" style="color:#8e8e93;font-size:13px">Henüz etkinlik yok.</div>
                </div>
            </div>
        `;
    },
    init() {}
};
