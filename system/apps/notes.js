// Notlar
return {
    render() {
        const notes = JSON.parse(localStorage.getItem('os_notes') || '[]');
        return `
            <div style="padding:20px;min-height:100%">
                <h1 style="font-size:24px;margin-bottom:20px">📝 Notlar</h1>
                <div style="display:flex;gap:8px;margin-bottom:16px">
                    <input id="note-input" placeholder="Yeni not..." style="flex:1;
                        padding:12px;border:1px solid #ddd;border-radius:8px;font-size:14px">
                    <button id="note-add" style="padding:12px 18px;border:none;
                        border-radius:8px;background:#ffcc00;font-weight:600;cursor:pointer">+</button>
                </div>
                <div id="note-list">
                    ${notes.map((n, i) => `
                        <div style="background:#fffbea;padding:12px;border-radius:8px;
                             margin-bottom:8px;display:flex;justify-content:space-between;
                             align-items:center">
                            <span>${n}</span>
                            <button onclick="window.__delNote(${i})"
                                style="background:none;border:none;font-size:18px;cursor:pointer">🗑️</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    init() {
        const input = document.getElementById('note-input');
        const addBtn = document.getElementById('note-add');

        addBtn.onclick = () => {
            const val = input.value.trim();
            if (!val) return;
            const notes = JSON.parse(localStorage.getItem('os_notes') || '[]');
            notes.push(val);
            localStorage.setItem('os_notes', JSON.stringify(notes));
            input.value = '';
            // Yeniden render
            const handler = runAppCode('notes', GH.appCache['notes'].code);
            document.getElementById('app-container').innerHTML = handler.render();
            handler.init();
        };

        window.__delNote = (i) => {
            const notes = JSON.parse(localStorage.getItem('os_notes') || '[]');
            notes.splice(i, 1);
            localStorage.setItem('os_notes', JSON.stringify(notes));
            const handler = runAppCode('notes', GH.appCache['notes'].code);
            document.getElementById('app-container').innerHTML = handler.render();
            handler.init();
        };
    }
};
