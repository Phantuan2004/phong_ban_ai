// Cấu hình AI: Local (Ollama), Web Chat (Playwright), và API Free Tier
const AI_CFG_KEY = 'ai_office_cfg_v1';
const AI_ROLES = [
    { id: 'ceo', label: 'CEO (Lương Quốc Dũng)', defProv: 'ollama', defModel: 'qwen2.5:3b' },
    { id: 'yt_head', label: 'Trưởng phòng YT (Phạm Hà My)', defProv: 'openrouter', defModel: 'openrouter/free' },
    { id: 'yt_wr', label: 'Biên kịch (Lê Minh Khôi)', defProv: 'gemini_web', defModel: 'gemini.google.com' },
    { id: 'yt_th', label: 'Thumbnail (Bùi Thảo Vy)', defProv: 'chatgpt_web', defModel: 'chatgpt.com' },
    { id: 'yt_ed', label: 'Editor (Nguyễn Tuấn Kiệt)', defProv: 'openrouter', defModel: 'openrouter/free' },
    { id: 'yt_an', label: 'SEO & Analytics (Ngô Đức Anh)', defProv: 'chatgpt_web', defModel: 'chatgpt.com' }
];

const DEF_CFG = () => ({
    ollamaUrl: 'http://localhost:11434',
    bridgeUrl: 'http://127.0.0.1:3456',
    geminiKey: '',
    groqKey: '',
    orKey: '',
    roles: Object.fromEntries(AI_ROLES.map(r => [r.id, { provider: r.defProv, model: r.defModel }]))
});

function loadCfg() {
    try {
        const raw = JSON.parse(localStorage.getItem(AI_CFG_KEY) || 'null');
        const d = DEF_CFG();
        if (!raw) return d;
        const roles = { ...d.roles, ...(raw.roles || {}) };
        Object.values(roles).forEach(r => {
            if (!r) return;
            if (r.provider === 'gemini' && r.model === 'gemini-2.0-flash') r.model = 'gemini-3.8-flash';
            if (r.provider === 'groq') { r.provider = 'chatgpt_web'; r.model = 'chatgpt.com'; }
        });
        return { ...d, ...raw, roles };
    } catch {
        return DEF_CFG();
    }
}

let aiCfg = loadCfg();
const saveCfg = () => localStorage.setItem(AI_CFG_KEY, JSON.stringify(aiCfg));

const cfgBack = document.getElementById('aiCfgBack');
const cfgRolesEl = document.getElementById('cfgRoles');

function renderCfgModal() {
    document.getElementById('cOllamaUrl').value = aiCfg.ollamaUrl || 'http://localhost:11434';
    document.getElementById('cBridgeUrl').value = aiCfg.bridgeUrl || 'http://127.0.0.1:3456';
    document.getElementById('cGeminiKey').value = aiCfg.geminiKey || '';
    document.getElementById('cGroqKey').value = aiCfg.groqKey || '';
    document.getElementById('cOrKey').value = aiCfg.orKey || '';
    cfgRolesEl.innerHTML = '';
    AI_ROLES.forEach(r => {
        const rc = aiCfg.roles[r.id] || { provider: r.defProv, model: r.defModel };
        const d = document.createElement('div');
        d.className = 'cfg-f full';
        d.innerHTML = `<label>${r.label}</label><div class="ai-row"><select data-rp="${r.id}"><option value="ollama">Ollama (Local)</option><option value="gemini_web">Gemini Web (Playwright)</option><option value="chatgpt_web">ChatGPT Web (Playwright)</option><option value="gemini">Gemini API</option><option value="groq">Groq API</option><option value="openrouter">OpenRouter</option></select><input data-rm="${r.id}" class="ai-in" value="${rc.model}"></div>`;
        d.querySelector('select').value = rc.provider;
        cfgRolesEl.append(d);
    });
}

document.getElementById('bAiCfg').onclick = () => { renderCfgModal(); cfgBack.style.display = 'flex'; };
document.getElementById('bCfgClose').onclick = () => { cfgBack.style.display = 'none'; };
document.getElementById('bCfgSave').onclick = () => {
    aiCfg.ollamaUrl = document.getElementById('cOllamaUrl').value.trim();
    aiCfg.bridgeUrl = document.getElementById('cBridgeUrl').value.trim();
    aiCfg.geminiKey = document.getElementById('cGeminiKey').value.trim();
    aiCfg.groqKey = document.getElementById('cGroqKey').value.trim();
    aiCfg.orKey = document.getElementById('cOrKey').value.trim();
    AI_ROLES.forEach(r => {
        aiCfg.roles[r.id] = {
            provider: cfgRolesEl.querySelector(`[data-rp="${r.id}"]`).value,
            model: cfgRolesEl.querySelector(`[data-rm="${r.id}"]`).value.trim()
        };
    });
    saveCfg();
    cfgBack.style.display = 'none';
    log('Đã lưu cấu hình AI', green);
};

document.getElementById('fEnv').onchange = async e => {
    const f = e.target.files?.[0];
    if (!f) return;
    const txt = await f.text();
    const map = {};
    txt.split(/\r?\n/).forEach(line => {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*;?\s*$/i);
        if (m) map[m[1].toUpperCase()] = m[2].replace(/^["']|["']$/g, '');
    });
    let n = 0;
    if (map.GEMINI_API) { document.getElementById('cGeminiKey').value = map.GEMINI_API; n++; }
    if (map.GROQ_API) { document.getElementById('cGroqKey').value = map.GROQ_API; n++; }
    if (map.OPEN_ROUTER_API) { document.getElementById('cOrKey').value = map.OPEN_ROUTER_API; n++; }
    document.getElementById('envMsg').textContent = n ? `Đã nạp ${n} key từ ${f.name}` : 'Không tìm thấy key hợp lệ';
};
