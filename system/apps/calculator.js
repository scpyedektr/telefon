// Hesap Makinesi
let display = '0';
let prev = null;
let op = null;
let waitNew = false;

return {
    render() {
        return `
            <div style="padding:20px;min-height:100%">
                <h1 style="font-size:24px;margin-bottom:20px">🧮 Hesap Makinesi</h1>
                <div id="calc-display" style="background:#1a1a1a;color:#fff;font-size:42px;
                     text-align:right;padding:20px;border-radius:12px;margin-bottom:20px;
                     font-weight:300;min-height:80px;overflow:hidden">0</div>
                <div id="calc-keys" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px"></div>
            </div>
        `;
    },
    init() {
        const keys = [
            'C','±','%','÷',
            '7','8','9','×',
            '4','5','6','−',
            '1','2','3','+',
            '0','.','='
        ];
        const container = document.getElementById('calc-keys');
        const disp = document.getElementById('calc-display');

        keys.forEach(k => {
            const btn = document.createElement('button');
            btn.textContent = k;
            const isOp = ['÷','×','−','+','='].includes(k);
            const isZero = k === '0';
            btn.style.cssText = `
                padding:18px;border:none;border-radius:10px;font-size:20px;
                cursor:pointer;background:${isOp ? '#ff9500' : '#e5e5ea'};
                color:${isOp ? '#fff' : '#000'};grid-column:${isZero ? 'span 2' : 'auto'};
                transition:transform 0.1s;
            `;
            btn.onclick = () => {
                if (k === 'C') { display = '0'; prev = null; op = null; waitNew = false; }
                else if (k === '=') {
                    if (op && prev !== null) {
                        const a = parseFloat(prev);
                        const b = parseFloat(display);
                        let r = 0;
                        if (op === '+') r = a + b;
                        if (op === '−') r = a - b;
                        if (op === '×') r = a * b;
                        if (op === '÷') r = b === 0 ? 0 : a / b;
                        display = String(Math.round(r * 1000000000) / 1000000000);
                        prev = null; op = null; waitNew = true;
                    }
                }
                else if (['+','−','×','÷'].includes(k)) {
                    prev = display; op = k; waitNew = true;
                }
                else if (k === '±') { display = String(-parseFloat(display)); }
                else if (k === '%') { display = String(parseFloat(display) / 100); }
                else {
                    if (waitNew || display === '0') { display = k; waitNew = false; }
                    else display += k;
                }
                disp.textContent = display;
            };
            container.appendChild(btn);
        });
    }
};
