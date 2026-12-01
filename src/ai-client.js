// Giao tiếp với các AI provider (Ollama, Playwright Bridge, Gemini, Groq, OpenRouter)
async function postJson(url, headers, body) {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(body)
    });
    const txt = await res.text();
    let data;
    try { data = JSON.parse(txt); } catch { data = { raw: txt }; }
    if (!res.ok) {
        throw new Error(data?.error?.message || data?.error || ('HTTP ' + res.status + ': ' + txt.slice(0, 160)));
    }
    return data;
}

async function callAI(roleId, systemPrompt, userPrompt) {
    const rc = aiCfg.roles[roleId] || { provider: 'ollama', model: 'qwen2.5:3b' };
    const p = rc.provider;
    const m = (rc.model || '').trim();

    if (p === 'ollama') {
        const base = (aiCfg.ollamaUrl || 'http://localhost:11434').replace(/\/+$/, '');
        const d = await postJson(base + '/api/chat', {}, {
            model: m || 'qwen2.5:3b',
            stream: false,
            messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }]
        });
        return (d.message?.content || '').trim();
    }

    if (p === 'gemini_web' || p === 'chatgpt_web') {
        const base = (aiCfg.bridgeUrl || 'http://127.0.0.1:3456').replace(/\/+$/, '');
        const d = await postJson(base + '/chat', {}, { provider: p, systemPrompt, userPrompt });
        return (d.text || '').trim();
    }

    if (p === 'gemini') {
        if (!aiCfg.geminiKey) throw new Error('Chưa nhập GEMINI_API key trong Cài đặt AI');
        const model = m || 'gemini-3.8-flash';
        const d = await postJson(
            `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiCfg.geminiKey)}`,
            {},
            {
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: 'user', parts: [{ text: userPrompt }] }]
            }
        );
        return (d.candidates?.[0]?.content?.parts || []).map(x => x.text || '').join('').trim();
    }

    if (p === 'groq') {
        if (!aiCfg.groqKey) throw new Error('Chưa nhập GROQ_API key trong Cài đặt AI');
        const d = await postJson('https://api.groq.com/openai/v1/chat/completions', {
            Authorization: 'Bearer ' + aiCfg.groqKey
        }, {
            model: m || 'llama-3.3-70b-versatile',
            messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }]
        });
        return (d.choices?.[0]?.message?.content || '').trim();
    }

    if (p === 'openrouter') {
        if (!aiCfg.orKey) throw new Error('Chưa nhập OPEN_ROUTER_API key trong Cài đặt AI');
        const d = await postJson('https://openrouter.ai/api/v1/chat/completions', {
            Authorization: 'Bearer ' + aiCfg.orKey,
            'HTTP-Referer': location.href || 'http://localhost',
            'X-Title': 'Phong Ban AI 3D'
        }, {
            model: m || 'openrouter/free',
            messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }]
        });
        return (d.choices?.[0]?.message?.content || '').trim();
    }

    throw new Error('Provider không hợp lệ: ' + p);
}
