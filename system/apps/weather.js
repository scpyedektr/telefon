// Hava Durumu Uygulaması
return {
    render() {
        const cities = [
            { name: 'İstanbul', temp: 18, cond: '⛅', desc: 'Parçalı Bulutlu', hum: 65, wind: 12 },
            { name: 'Ankara', temp: 14, cond: '☀️', desc: 'Güneşli', hum: 45, wind: 8 },
            { name: 'İzmir', temp: 22, cond: '🌤️', desc: 'Az Bulutlu', hum: 55, wind: 10 },
            { name: 'Antalya', temp: 25, cond: '☀️', desc: 'Açık', hum: 50, wind: 7 },
        ];
        const city = cities[0];

        return `
            <div style="background:linear-gradient(180deg,#32ade6,#007aff);min-height:100%;color:#fff;padding:20px">
                <h1 style="font-size:22px;margin-bottom:20px">☀️ Hava Durumu</h1>

                <div style="text-align:center;padding:30px 0">
                    <div style="font-size:90px">${city.cond}</div>
                    <div style="font-size:72px;font-weight:200;line-height:1">${city.temp}°</div>
                    <div style="font-size:18px;margin-top:8px">${city.name}</div>
                    <div style="font-size:14px;opacity:0.8;margin-top:4px">${city.desc}</div>
                </div>

                <div style="display:flex;justify-content:space-around;background:rgba(255,255,255,0.15);
                    border-radius:16px;padding:16px;margin-bottom:20px">
                    <div style="text-align:center">
                        <div style="font-size:22px">💧</div>
                        <div style="font-size:12px;opacity:0.7;margin-top:4px">Nem</div>
                        <div style="font-size:16px;font-weight:600">${city.hum}%</div>
                    </div>
                    <div style="text-align:center">
                        <div style="font-size:22px">💨</div>
                        <div style="font-size:12px;opacity:0.7;margin-top:4px">Rüzgar</div>
                        <div style="font-size:16px;font-weight:600">${city.wind} km/s</div>
                    </div>
                    <div style="text-align:center">
                        <div style="font-size:22px">🌡️</div>
                        <div style="font-size:12px;opacity:0.7;margin-top:4px">Hissedilen</div>
                        <div style="font-size:16px;font-weight:600">${city.temp + 2}°</div>
                    </div>
                </div>

                <h2 style="font-size:14px;opacity:0.8;margin-bottom:10px">Diğer Şehirler</h2>
                <div style="display:flex;flex-direction:column;gap:8px">
                    ${cities.slice(1).map(c => `
                        <div style="background:rgba(255,255,255,0.12);border-radius:12px;
                            padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
                            <div>
                                <div style="font-size:14px;font-weight:600">${c.name}</div>
                                <div style="font-size:11px;opacity:0.7">${c.desc}</div>
                            </div>
                            <div style="font-size:24px">${c.cond}</div>
                            <div style="font-size:24px;font-weight:300">${c.temp}°</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    init() {}
};
